# Custom Video Player

A custom video player built using React.js with interactive playback controls, volume management, fullscreen mode, Picture-in-Picture support, and keyboard shortcuts.

## Features

- **Play / Pause:** Control video playback.
- **Mute / Unmute:** Toggle audio.
- **Volume Control:** Adjust video volume.
- **Progress Bar:** Seek forward and backward through the video.
- **Time Display:** View current playback time and total duration.
- **Fullscreen Mode:** Watch videos in fullscreen.
- **Picture-in-Picture:** Play videos in a floating window.
- **Keyboard Shortcuts:** Control playback using your keyboard.
- **Error Handling:** Display an error message when the video cannot load.
- **Responsive Layout:** Video player layout adapts to different screen sizes.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| Space | Play / Pause |
| F | Toggle Fullscreen |
| I | Toggle Picture-in-Picture |
| M | Mute / Unmute |
| Left Arrow | Rewind 5 seconds |
| Right Arrow | Forward 5 seconds |
| Up Arrow | Increase Volume |
| Down Arrow | Decrease Volume |
| J | Rewind 10 seconds |
| L | Forward 10 seconds |

## Tech Stack

- **Frontend:** React.js
- **Language:** JavaScript
- **Styling:** CSS and utility classes
- **Hooks:** useState, useRef, useEffect
- **Build Tool:** Create React App
- **Package Manager:** npm

## Project Structure

```text
video-player/
├── public/
├── src/
│   ├── components/
│   │   └── video_player.js
│   ├── App.js
│   ├── App.css
│   ├── index.css
│   └── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/raoshab30062003-dotcom/Video-Player.git
```

2. Navigate to the project directory:

```bash
cd Video-Player
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open your browser and visit:

```text
http://localhost:3000
```

## Build for Production

To create an optimized production build:

```bash
npm run build
```

## Learning Objectives

- Understanding React functional components.
- Working with React Hooks.
- Handling HTML5 video events.
- Managing playback state.
- Using browser Fullscreen and Picture-in-Picture APIs.
- Implementing keyboard event listeners.
- Creating custom media controls.

## Author

**Rohit Yadav**

GitHub: [raoshab30062003-dotcom](https://github.com/raoshab30062003-dotcom)

---

This project was developed for learning and practicing React.js and browser media APIs.