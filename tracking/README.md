# MediaPipe Tracker

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-00A3E0?style=for-the-badge&logo=google&logoColor=white)

An Electron application that demonstrates motion tracking using MediaPipe's pose and face mesh models, with a focus on performance monitoring.

## Features

- **Multi-Model Tracking**: Simultaneously tracks both body pose and facial landmarks
- **Performance Monitoring**: Displays real-time FPS (Frames Per Second) counter
- **Visual Feedback**: Renders pose and face landmarks on top of semi-transparent video
- **Secure Architecture**: Uses context isolation and preload scripts for better security

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **MediaPipe Models**: 
  - Pose: For body pose estimation
  - FaceMesh: For facial landmark detection
- **Canvas API**: For rendering the tracking landmarks and connections

## How It Works

1. The application captures video from the webcam
2. Each frame is processed by both the MediaPipe Pose and FaceMesh models
3. Detected landmarks are visualized on a canvas overlaid on a semi-transparent video
4. Real-time performance metrics (FPS) are displayed

## Installation

```bash
# Navigate to the project directory
cd tracking

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Webcam
- Node.js and npm
- Modern GPU for optimal performance

## Architecture Notes

This application demonstrates best practices for Electron development:
- Uses preload scripts for security
- Implements context isolation
- Loads MediaPipe models from CDN for faster startup

## Development

To enable development tools, uncomment the following line in `main.js`:
```javascript
// win.webContents.openDevTools() // ← uncomment to see logs
```

The semi-transparent video background helps with debugging by allowing you to see both the raw video and the tracking overlay simultaneously.
