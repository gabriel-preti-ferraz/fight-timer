# Fight Timer

![GitHub repo size](https://img.shields.io/github/repo-size/gabriel-preti-ferraz/fight-timer?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/gabriel-preti-ferraz/fight-timer?style=for-the-badge)
![GitHub open issues](https://img.shields.io/github/issues/gabriel-preti-ferraz/fight-timer?style=for-the-badge)
![GitHub open pull requests](https://img.shields.io/github/issues-pr/gabriel-preti-ferraz/fight-timer?style=for-the-badge)


<img src="assets/desktop.png"> <img src="assets/mobile.png">

> A simple, distraction-free interval timer for combat sports. Set the round and rest times, press start, and it cycles round → rest → round until you stop it, with audible warnings in the last 10 seconds and at the end of every phase.

<p align="center">Visit the project <a href="https://gabriel-preti-ferraz.github.io/fight-timer/" target="_blank">here!</a></p>

### 🔧 Adjustments and improvements

The project is still under development, and the next updates will focus on the following tasks:

- [x] Infinite round / rest cycle
- [x] Configurable round and rest times
- [x] Start, pause and restart controls
- [x] Beeps in the last 10 seconds and at the end of each phase
- [x] Responsive layout (desktop and mobile)
- [x] English / Portuguese language switch
- [x] Always-on display (Mobile)
- [x] Installable app with offline support (PWA)
- [ ] Mobile apps for Android and iOS

## 🧪 Technologies

Here are the technologies used in this project:

* HTML5;
* CSS3;
* JavaScript (vanilla, no frameworks);
* Web Audio API (beeps);
* Screen Wake Lock API (keeps the screen on while the timer runs).

## 💻 Prerequisites

Before getting started, make sure you meet the following requirements:
* You have a modern web browser (`Chrome`, `Edge`, `Firefox` or `Safari`);
* You have a `Windows / Linux / Mac` machine, or a phone with a browser.

There are no dependencies and no build step.

## 🚀 Installing Fight Timer

To install Fight Timer, follow these steps:

* Clone the repository: `git clone https://github.com/gabriel-preti-ferraz/fighttimer`
* Enter the folder: `cd fighttimer`
* Install dependencies: nothing to install, it is plain HTML, CSS and JavaScript.

To run it, just open `index.html` in your browser.

## ☕ Using Fight Timer

To use Fight Timer, follow these steps:

* Set the round time with the `+` and `-` buttons (15-second steps) or type it as `mm:ss`;
* Set the rest time the same way;
* Press `Start` to begin the first round;
* In the last 10 seconds of each phase, a short beep sounds every second and the display turns red;
* When a phase ends, a long beep sounds and the next phase starts automatically;
* Press `Pause` to stop the clock and `Continue` to resume from where you stopped;
* Press `Restart` to go back to round 1 and unlock the settings.

Good to know:

* Times accept `mm:ss` (or just the number of minutes, like `3`) from `00:05` to `99:59`;
* The settings are locked while the timer is running or paused;
* The language can be switched between English and Portuguese in the header, and your choice is remembered;
* Sound only starts after your first click on `Start`, because browsers block audio before any interaction.

Quick test: set the round to `00:10` and the rest to `00:07` to hear the beeps and see the phase change right away.

## 📁 Project structure

```
fighttimer/
├── index.html     # page structure
├── style.css      # visual design
├── script.js      # timer logic, sounds and translations
├── sw.js          # service worker: caching, offline functionality, and PWA updates
├── manifest.json  # PWA settings
├── assets/        # static files

```

## 📫 Contributing to Fight Timer
To contribute to Fight Timer, follow these steps:

1. Fork this repository;
2. Create a branch: `git checkout -b <branch_name>`;
3. Make your changes and commit them: `git commit -m '<commit_message>'`;
4. Push to your branch: `git push origin <branch_name>`;
5. Create a pull request.

Alternatively, refer to GitHub’s documentation on [how to create a pull request](https://help.github.com/en/github/collaborating-with-issues-and-pull-requests/creating-a-pull-request).

## 📝 License

This project is under license. See the file [LICENSE](LICENSE) for more details.

[⬆ Back to top](#fight-timer)<br>