# Electron Camera App

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

A simple Electron application that demonstrates how to access and display the user's camera feed.

## Features

- **Camera Access**: Requests and displays the user's webcam stream
- **Simple Interface**: Minimal UI that focuses on the camera feed
- **Cross-Platform**: Works on Windows, macOS, and Linux

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **WebRTC**: Uses the `getUserMedia` API to access the camera
- **jQuery**: Included for potential UI enhancements

## Installation

```bash
# Navigate to the project directory
cd camera

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Webcam/camera device
- Node.js and npm
- Electron

## How It Works

This application uses the WebRTC `getUserMedia` API to access the user's camera. The video stream is then displayed in a video element on the page.

The implementation is deliberately simple, making it an excellent starting point for more complex camera-based applications such as:

- Video chat applications
- Photo booth applications
- Computer vision projects
- Motion detection systems

## Privacy Notice

When running this application, your browser will request permission to access your camera. No video data is sent over the network or stored - it's only displayed locally in the application window.
