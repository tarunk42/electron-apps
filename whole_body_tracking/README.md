# Full-Body Tracking

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![MediaPipe](https://img.shields.io/badge/MediaPipe-00A3E0?style=for-the-badge&logo=google&logoColor=white)

A comprehensive body tracking application that simultaneously tracks body pose, facial landmarks, and hand movements using multiple MediaPipe models.

## Features

- **Complete Body Tracking**: Combines pose, face, and hand tracking in a single application
- **Real-time Processing**: Processes all tracking models simultaneously for fluid performance
- **Visual Rendering**: Displays tracking points and connections for all body parts
- **Mirrored View**: Shows a mirror image for more intuitive interaction

## Components

1. **Body Pose Tracking**: Detects 33 body landmarks including torso, limbs, and head
2. **Face Mesh**: Maps 468 facial landmarks for detailed facial feature tracking
3. **Hand Tracking**: Identifies 21 landmarks on each hand (knuckles, joints, fingertips)

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **MediaPipe Models**:
  - Pose: For full-body pose estimation
  - Face Mesh: For facial landmark detection
  - Hands: For hand landmark detection
- **HTML5 Canvas**: For rendering the visualization overlays

## Installation

```bash
# Navigate to the project directory
cd whole_body_tracking

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Webcam
- Sufficient processing power for running multiple ML models simultaneously
- Node.js and npm

## Model Configuration

The application configures each model for optimal performance:

- **Pose**: Medium complexity with landmark smoothing
- **Face Mesh**: Single face detection with refined landmarks for eyes and lips
- **Hands**: Two-hand tracking with minimal detection confidence

## Potential Applications

- Motion capture for animation
- Full-body gesture control systems
- Interactive AR experiences
- Physical therapy and movement analysis
- Virtual try-on solutions
