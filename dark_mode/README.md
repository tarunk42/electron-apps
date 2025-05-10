# Electron Dark Mode Demo

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A simple demonstration of implementing dark mode in an Electron application using native theming capabilities.

## Features

- **Theme Toggling**: Switch between light and dark mode with a button click
- **System Theme Detection**: Automatically detect and match the system theme
- **Reset Option**: Revert to using the system's theme preference
- **Context Bridge**: Secure communication between renderer and main processes

## How It Works

This application demonstrates three key approaches to theme management in Electron:

1. **Manual Theme Control**: Allow users to explicitly choose light or dark mode
2. **System Integration**: Follow the operating system's theme preference
3. **CSS Media Queries**: Style the application based on the selected theme

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **CSS Media Queries**: For styling based on color scheme
- **IPC Communication**: For secure main/renderer process communication

## Key Components

- **main.js**: Controls the application lifecycle and manages the native theme
- **preload.js**: Exposes secure APIs to the renderer process via contextBridge
- **renderer.js**: Handles user interactions and updates the UI
- **styles.css**: Contains theme-specific styling using CSS media queries

## Installation

```bash
# Navigate to the project directory
cd dark_mode

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Node.js and npm
- Electron

## Implementation Details

The application uses Electron's `nativeTheme` API to:

- Toggle between dark and light mode
- Reset to the system's theme preference
- Detect the current theme setting

This implementation demonstrates best practices for:
- Secure IPC communication using contextBridge
- Responsive theme switching without application restart
- CSS styling that responds to theme changes
