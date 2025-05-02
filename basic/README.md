# Electron Basic Template

![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

A minimal Electron application template that provides the essential structure for building desktop applications.

## Features

- **Minimal Setup**: Contains only the necessary files to get started
- **Preload Script**: Includes a preload script pattern for secure main-to-renderer communication
- **Cross-Platform**: Works on Windows, macOS, and Linux

## Project Structure

- **main.js**: Entry point for the Electron application, manages windows and application lifecycle
- **preload.js**: Bridge between main and renderer processes, used to safely expose APIs
- **index.html**: Basic HTML content for the application window

## Getting Started

This template serves as an excellent starting point for new Electron projects. To use it:

```bash
# Navigate to the project directory
cd basic

# Install dependencies
npm install

# Start the application
npm start
```

## Requirements

- Node.js and npm
- Electron

## Development Notes

This template follows Electron best practices:
- Separates main and renderer processes
- Uses a preload script for secure inter-process communication
- Handles platform-specific behaviors (like window management on macOS)

## Customization

To build upon this template:

1. Add your application code to index.html or create additional HTML files
2. Extend main.js to add more Electron functionality (menus, dialogs, etc.)
3. Use preload.js to expose main process capabilities to the renderer
