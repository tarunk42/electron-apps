# Electron Applications Collection

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)

This repository contains a collection of Electron applications showcasing various features and capabilities, with a focus on computer vision, motion tracking, and gesture control.

## Project Index

### Computer Vision & Motion Tracking
1. [**Gesto - Gesture Control**](./Gesto-Electron-Gesture-Control/) - Control your mouse cursor with hand gestures
2. [**3D Avatar Tracking**](./3d_tracking/) - Animate a 3D avatar using body pose detection
3. [**Face Mesh**](./face_mesh/) - Real-time face landmark detection and mesh visualization
4. [**Whole Body Tracking**](./whole_body_tracking/) - Comprehensive tracking of face, hands, and body pose
5. [**Tracking**](./tracking/) - Basic motion tracking implementation

### Camera Utilities
1. [**Camera**](./camera/) - Simple webcam application
2. [**Cam Track**](./cam_track/) - Camera tracking utility

### UI/UX Examples
1. [**Dark Mode**](./dark_mode/) - Implementation of dark mode in Electron
2. [**Basic**](./basic/) - Minimal Electron application template

### Graphics & Visualization
1. [**WebGL**](./webgl/) - 3D rendering with WebGL in Electron

## Technology Stack

This collection demonstrates the integration of:

- **Electron** - Cross-platform desktop applications with web technologies
- **MediaPipe** - Real-time computer vision models
- **TensorFlow.js** - Machine learning in JavaScript
- **Three.js** - 3D graphics in the browser
- **WebGL** - Hardware-accelerated graphics

## Getting Started

Each project has its own folder with a dedicated README and setup instructions. To run any project:

1. Navigate to the project directory
   ```bash
   cd [project-folder]
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the application
   ```bash
   npm start
   ```

## Requirements

- Node.js (latest LTS version recommended)
- Electron
- Web camera (for motion tracking applications)
- Modern browser with WebGL support

## License

Each project may have its own license. Please check individual project folders for license information.

## ⚠️ Common Issues and Solutions

When working with MediaPipe in Electron, you may encounter these issues:

| Issue | Solution |
|-------|----------|
| **Path Resolution** | Use relative paths (`./node_modules/...`) instead of absolute paths (`/node_modules/...`) |
| **Missing Exports** | Access MediaPipe objects via global variables instead of ES imports |
| **Package Versions** | Pin specific versions for each MediaPipe package (they differ!) |
| **Video Mirroring** | Coordinate `selfieMode` setting with CSS transforms to avoid double mirroring |
| **Asset Loading** | Use `locateFile` parameter in MediaPipe constructors to locate model assets |

For detailed debugging insights, see [issues.txt](./issues.txt).

## 👤 Author

Tarun Kashyap  
GitHub: [@tarunk42](https://github.com/tarunk42)  
LinkedIn: [tarun-kashyap](https://www.linkedin.com/in/tarun-kashyap/)  
Website: [tarunk42.github.io](https://tarunk42.github.io/)
