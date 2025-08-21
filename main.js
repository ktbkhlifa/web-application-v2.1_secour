// main.js - The entry point for our Electron app

const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let pythonProcess;

// This function starts the Python/Flask backend server
function startPythonBackend() {
    console.log("Starting Python backend...");
    pythonProcess = spawn('python', ['app.py']);

    // Log output from the Python script for debugging
    pythonProcess.stdout.on('data', (data) => {
        console.log(`[Python] ${data}`);
    });

    // Log any errors from the Python script
    pythonProcess.stderr.on('data', (data) => {
        console.error(`[Python ERROR] ${data}`);
    });
}

// This function creates the main desktop window
function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1600,
        height: 900,
        icon: path.join(__dirname, 'static/assets/icon.ico'), // Optional: sets the window icon
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    // and load the index.html of the app.
    mainWindow.loadFile('templates/index.html');

    // [MODIFIED] This line is now active and will open the DevTools automatically
    mainWindow.webContents.openDevTools();
}

// This method is called when Electron has finished initialization
app.whenReady().then(() => {
    startPythonBackend(); // Start Python server first
    createWindow(); // Then create the app window

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

// This method is called when the app is closing
app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') {
        console.log("Stopping Python backend...");
        pythonProcess.kill(); // IMPORTANT: Kill the python process
        app.quit();
    }
});