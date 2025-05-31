# 3D Avatar Tracking

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-00A3E0?style=for-the-badge&logo=google&logoColor=white)

A real-time 3D avatar animation application that uses body pose tracking to animate a 3D character.

## Features

- **Real-time Pose Detection**: Captures body movements through a webcam
- **Dual Window Interface**:
  - Camera window showing pose tracking landmarks
  - 3D window displaying the animated avatar
- **Full-Body Animation**: Maps detected body landmarks to a 3D character model
- **Reset Function**: Button to reset the avatar to its default position

## How It Works

1. The application launches two windows side by side:
   - **PoseCam**: Shows the webcam feed with pose tracking landmarks overlaid
   - **Avatar3D**: Displays a 3D character that mimics your movements

2. The MediaPipe Pose model detects body landmarks from the webcam feed

3. Detected landmarks are sent from the PoseCam window to the Avatar3D window via Electron's IPC

4. The Avatar3D window applies the landmark positions to the 3D character's skeleton, creating real-time animation

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **MediaPipe Pose**: Google's pose detection model
- **Three.js**: JavaScript 3D library for rendering the avatar
- **GLTF/GLB**: 3D model format for the avatar

## Installation

```bash
# Navigate to the project directory
cd 3d_tracking

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Webcam
- Modern computer with GPU acceleration (for smooth performance)
- Node.js and npm

## Usage

1. Launch the application using `npm start`
2. Position yourself in view of the camera (ensure your whole body is visible)
3. Move around to see the avatar mimic your movements
4. Use the "Reset Avatar" button if the avatar gets into an unusual position

## Customization

The application uses a default 3D model located at `68779a215cf6b831d3d1f8c5.glb`. You can replace this with your own GLB model by:

1. Preparing a rigged 3D character model in GLB format
2. Replacing the file in the project directory
3. Adjusting the bone mappings in `avatar_renderer.js` if necessary
