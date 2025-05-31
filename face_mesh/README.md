# Electron Face Mesh

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-00A3E0?style=for-the-badge&logo=google&logoColor=white)

A desktop application for real-time face landmark detection and mesh visualization using MediaPipe FaceMesh.

## Features

- **Real-time Face Detection**: Detects faces in webcam feed
- **Facial Landmark Tracking**: Identifies and tracks 468 facial landmarks
- **Face Mesh Visualization**: Displays a mesh overlay on detected faces
- **Mirrored View**: Shows a mirror image for more intuitive interaction

## How It Works

1. The application captures video from your webcam
2. MediaPipe's Face Mesh model processes each frame to detect facial landmarks
3. Detected landmarks are visualized as a mesh overlay on your face
4. The application renders both the contour outline and the full tesselation mesh

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **MediaPipe Face Mesh**: Google's facial landmark detection model
- **HTML5 Canvas**: For rendering the mesh visualization

## Installation

```bash
# Navigate to the project directory
cd face_mesh

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Webcam
- Node.js and npm

## Configuration Options

The Face Mesh model is configured with the following options:

- `maxNumFaces`: 1 (detects only one face at a time)
- `refineLandmarks`: true (includes additional landmarks around eyes and lips)
- `minDetectionConfidence`: 0.5
- `minTrackingConfidence`: 0.5

These options can be adjusted in `renderer.js` for different use cases.

## Potential Applications

- Facial expression analysis
- AR filters and effects
- Face tracking for gaming or interactive applications
- Face measurement and analysis
