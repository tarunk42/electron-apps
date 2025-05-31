# Gesto - Hand Gesture Control Application

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-00A3E0?style=for-the-badge&logo=google&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)

Gesto is a desktop application that allows you to control your computer using hand gestures. It uses machine learning to detect hand movements and gestures through your webcam and translates them into mouse and keyboard actions.

## Features

- **Hand Tracking**: Tracks hand movements in real-time using the webcam
- **Mouse Control**: Move your cursor naturally by moving your hand
- **Gesture Recognition**: Performs different actions based on recognized hand gestures:
  - 👍 **Thumb Up**: Scroll up
  - 👎 **Thumb Down**: Scroll down
  - ✌️ **Victory**: Switch between applications (Cmd + Tab)
  - ☝️ **Pointing Up**: Right Click
  - 🖐️ **Open Palm**: Minimize window (Alt + Cmd + M)
- **System Tray Integration**: Control the application from the system tray
- **Background Operation**: Works in the background without a visible window
- **Pause/Resume**: Easily pause or resume tracking from the system tray

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **MediaPipe**: Google's framework for building multimodal applied ML pipelines
- **TensorFlow.js**: Machine learning framework for JavaScript
- **nut.js**: Library for native UI automation
- **Gesture Recognizer Model**: Pre-trained model for hand gesture recognition

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- Webcam
- Sufficient processing power for real-time hand tracking and gesture recognition

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/gesto.git
cd gesto
```

2. Install dependencies:

```bash
npm install
```

3. Start the application:

```bash
npm start
```

## Usage

1. After launching the application, it will appear in your system tray
2. The webcam will automatically start tracking your hand movements
3. Use the system tray menu to:
   - Pause/Resume hand tracking
   - Quit the application

## Gesture Controls

| Gesture       | Action               |
| ------------- | -------------------- |
| Hand Movement | Mouse Cursor Control |
| Hold Still    | Left Click           |
| Thumb Up      | Scroll Up            |
| Thumb Down    | Scroll Down          |
| Victory Sign  | Switch Applications  |
| Pointing Up   | Right Click          |
| Open Palm     | Minimize Window      |

## Demo

Check out my video on Vimeo: [Watch the Demo](https://vimeo.com/1057622895/0dfcfeeb62)

## Dependencies

- @mediapipe/camera_utils: ^0.3.1675466862
- @mediapipe/hands: ^0.4.1675469240
- @mediapipe/tasks-vision: ^0.10.18
- @nut-tree-fork/nut-js: ^4.2.2
- @tensorflow-models/hand-pose-detection: ^2.0.1
- @tensorflow/tfjs: ^4.22.0
- electron: ^33.2.0

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the ISC License.
