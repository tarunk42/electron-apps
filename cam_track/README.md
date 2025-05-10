# Electron Pose Tracker

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-00A3E0?style=for-the-badge&logo=google&logoColor=white)

An Electron application that demonstrates real-time body pose tracking using the MediaPipe Pose model.

## Features

- **Real-time Pose Detection**: Tracks body landmarks through a webcam feed
- **Visual Feedback**: Renders pose landmarks and connections on top of the video
- **Automatic Camera Access**: Pre-configured to automatically request and grant camera permissions
- **Developer Tools**: Includes detached DevTools for debugging and development

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **MediaPipe Pose**: Google's pose detection model
- **Canvas API**: For rendering the pose landmarks and connections

## How It Works

1. The application captures video from the webcam
2. Each frame is processed by the MediaPipe Pose model
3. Detected body landmarks are visualized on a canvas overlaid on the video
4. The position and movement of 33 body landmarks are tracked in real-time

## Installation

```bash
# Navigate to the project directory
cd cam_track

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Webcam
- Node.js and npm

## Configuration

The pose detection model is configured with:
- `modelComplexity`: 1 (medium complexity)
- `smoothLandmarks`: true (for smoother landmark tracking)
- `selfieMode`: false (no horizontal flipping)

These options can be adjusted in `renderer.js` to balance performance and accuracy.

## Potential Applications

- Exercise form analysis
- Physical therapy and rehabilitation
- Motion capture for animation
- Interactive games and experiences
