// Imports
const {
    app,
    BrowserWindow
} = require('electron')

// Properties
let appWindow;

// Event listeners
app.on('ready', createWindow);

app.on('activate', () => {
    if (appWindow === null) {
        createWindow()
    }
});

// Methods
function createWindow() {
    // Format window
    appWindow = new BrowserWindow({
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });
    appWindow.maximize(); // Set application to fullscreen on start up
    appWindow.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
        if (permission === 'media') {
            callback(true); // grant camera/mic permissions
        } else {
            callback(false);
        }
    });

    // Load angular app into window
    appWindow.loadFile('./dist/v-puppeteer/browser/index.html')

    // Handle closing
    appWindow.on('closed', () => {
        appWindow = null
    });
}