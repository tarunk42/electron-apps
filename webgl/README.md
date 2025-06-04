# Electron WebGL Demo - Hello 3D World

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)

A demonstration of WebGL capabilities in an Electron application. This app loads a 3D model and allows interactive rotation and zooming based on mouse movements.

## Features

- **3D Model Rendering**: Displays a 3D model using WebGL and Three.js
- **Interactive Controls**: 
  - Rotate the model with mouse movements
  - Zoom in/out with the mouse wheel
- **Frameless Window**: Custom application window without standard OS chrome
- **GPU Acceleration**: Forces GPU acceleration with `--ignore-gpu-blacklist` flag

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **Three.js**: JavaScript 3D library
- **WebGL**: Browser API for rendering 3D graphics

## Installation

```bash
# Navigate to the project directory
cd webgl

# Install dependencies
npm install

# Start the application
npm start
```

## Technical Details

- Uses `Detector.js` to check for WebGL compatibility
- Implements custom window controls (close button)
- Handles mouse events for model interaction
- Forces GPU acceleration via Electron command line switches

## External Libraries

- [Three.js](https://github.com/mrdoob/three.js/) - JavaScript 3D library
