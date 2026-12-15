'use strict';

const timerEl = document.getElementById('timer')
const phaseLabelEl = document.getElementById('phase-label')
const nextInfoEl = document.getElementById('next-info')
const displayEl = document.getElementById('display')
const progressFillEl = document.getElementById('progress-fill')
const elapsedEl = document.getElementById('elapsed')
const totalEl = document.getElementById('total')
const startBtn = document.getElementById('start-btn')
const startBtnLabel = document.getElementById('start-btn-label')
const resetBtn = document.getElementById('reset-btn')

const settingInputs = {
    'round-time': document.getElementById('round-time'),
    'rest-time': document.getElementById('rest-time'),
}

const stepButtons = document.querySelectorAll('[data-step]')

const MIN_SECS = 5
const MAX_SECS = 5999
const WARNING_SECS = 10

const settings = {
    'round-time': 300,
    'rest-time': 60,
}

let phase = 'round'
let roundNumber = 1
let started = false
let running = false
let phaseMs = settings['round-time'] * 1000
let remainingMs = phaseMs
let endTime = 0
let lastBeepSecond = null
let intervalId = null
let wakeLock = null

function formatTime(totalSecs) {
    const m = Math.floor(totalSecs / 60)
    const s = totalSecs % 60
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0')
}

function parseTime(text) {
    const t = text.trim()
    let secs

    const match = t.match(/^(\d{1,3}):([0-5]?\d)$/)
    if (match) {
        secs = Number(match[1]) * 60 + Number(match[2])
    } else if (/^\d{1,2}$/.test(t)) {
        secs = Number(t) * 60
    } else {
        return null
    }

    if (secs < MIN_SECS || secs > MAX_SECS) return null
    return secs
}

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value))
}


let audioCtx = null

function unlockAudio() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext
        if (!AudioContextClass) return
        audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') audioCtx.resume()
}

function beep(freq, ms, volume) {
    if (!audioCtx) return

    const now = audioCtx.currentTime
    const dur = ms / 1000
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()

    osc.type = 'sine'
    osc.frequency.value = freq

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01)
    gain.gain.setValueAtTime(volume, now + Math.max(0.011, dur - 0.05))
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur)

    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now)
    osc.stop(now + dur + 0.02)
}

const beepWarning = () => beep(880, 150, 0.4)
const beepEnd = () => beep(520, 900, 0.6)

const ICON_PLAY = '<path d="M7 4.5v15l12-7.5z"></path>'
const ICON_PAUSE = '<path d="M8 5v14"></path><path d="M16 5v14"></path>'

function renderButton() {
    const icon = startBtn.querySelector('svg')

    if (running) {
        startBtnLabel.textContent = 'Pause'
        icon.innerHTML = ICON_PAUSE
    } else {
        startBtnLabel.textContent = started ? 'Continue' : 'Start'
        icon.innerHTML = ICON_PLAY
    }
}

function render() {
    const totalSecs = Math.round(phaseMs / 1000)
    const displaySecs = Math.ceil(remainingMs / 1000)
    const elapsedSecs = totalSecs - displaySecs
    const progress = clamp(((phaseMs - remainingMs) / phaseMs) * 100, 0, 100)

    displayEl.textContent = formatTime(displaySecs)
    elapsedEl.textContent = formatTime(elapsedSecs)
    totalEl.textContent = formatTime(totalSecs)
    progressFillEl.style.setProperty('--progress', progress + '%')

    if (phase === 'round') {
        phaseLabelEl.textContent = 'ROUND ' + roundNumber
        nextInfoEl.textContent = 'Next: rest · ' + formatTime(settings['rest-time'])
    } else {
        phaseLabelEl.textContent = 'REST'
        nextInfoEl.textContent =
            'Next: round ' + (roundNumber + 1) + ' · ' + formatTime(settings['round-time'])
    }

    timerEl.classList.toggle('is-rest', phase === 'rest')
    timerEl.classList.toggle(
        'is-warning',
        started && displaySecs <= WARNING_SECS && displaySecs > 0
    )

    document.title = started
        ? formatTime(displaySecs) + ' · Fight Timer'
        : 'Fight Timer';

    renderButton()
}

function lockSettings(locked) {
    Object.values(settingInputs).forEach((input) => (input.disabled = locked))
    stepButtons.forEach((btn) => (btn.disabled = locked))
}

function setIdleState() {
    phase = 'round'
    roundNumber = 1
    phaseMs = settings['round-time'] * 1000
    remainingMs = phaseMs
    lastBeepSecond = null
}

function startPhase() {
    const secs = phase === 'round' ? settings['round-time'] : settings['rest-time']
    phaseMs = secs * 1000
    remainingMs = phaseMs
    endTime = Date.now() + phaseMs
    lastBeepSecond = secs
}

function advancePhase() {
    if (phase === 'rest') roundNumber++
    phase = phase === 'round' ? 'rest' : 'round'

    const secs = phase === 'round' ? settings['round-time'] : settings['rest-time']
    phaseMs = secs * 1000
    endTime += phaseMs
    lastBeepSecond = secs
}

function tick() {
    if (!running) return

    remainingMs = endTime - Date.now()

    if (remainingMs <= 0) {
        while (remainingMs <= 0) {
            advancePhase()
            remainingMs = endTime - Date.now()
        }
        beepEnd()
    } else {
        const secs = Math.ceil(remainingMs / 1000);
        if (secs <= WARNING_SECS && secs >= 1 && secs !== lastBeepSecond) {
            lastBeepSecond = secs
            beepWarning()
        }
    }

    render()
}

async function requestWakeLock() {
    try {
        if ('wakeLock' in navigator) {
            wakeLock = await navigator.wakeLock.request('screen')
        }
    } catch (err) {}
}

function releaseWakeLock() {
    if (wakeLock) {
        wakeLock.release().catch(() => {})
        wakeLock = null
    }
}

function start() {
    unlockAudio()

    if (!started) {
        phase = 'round'
        roundNumber = 1
        startPhase()
        started = true
    } else {
        endTime = Date.now() + remainingMs
    }

    running = true
    lockSettings(true)
    intervalId = setInterval(tick, 100)
    requestWakeLock()
    render()
}

function pause() {
    remainingMs = Math.max(0, endTime - Date.now())
    running = false
    clearInterval(intervalId)
    releaseWakeLock()
    render()
}

function reset() {
    running = false
    started = false
    clearInterval(intervalId)
    releaseWakeLock()
    lockSettings(false)
    setIdleState()
    render()
}

startBtn.addEventListener('click', () => {
    if (running) pause()
    else start()
})

resetBtn.addEventListener('click', reset)

function commitSetting(id, secs) {
    settings[id] = secs;
    settingInputs[id].value = formatTime(secs);

    if (!started) {
        setIdleState()
        render()
    }
}

Object.entries(settingInputs).forEach(([id, input]) => {
    input.addEventListener('change', () => {
        const secs = parseTime(input.value)
        if (secs === null) {
            input.value = formatTime(settings[id])
        } else {
            commitSetting(id, secs)
        }
    })

    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') input.blur()
    })
})

stepButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const id = btn.dataset.target;
        const step = Number(btn.dataset.step)
        commitSetting(id, clamp(settings[id] + step, MIN_SECS, MAX_SECS))
    })
})

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && running) {
        tick()
        requestWakeLock()
    }
})

setIdleState()
render()