import { app, BrowserWindow, session } from "electron";

function createWindow(){
    const win = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        }
    });

    session.defaultSession.setPermissionRequestHandler(
        (webContents, permission, callback) => {
            if (permission === "media"){
                callback(true)
            } else {
                callback(false);
            }
        }
    )

    win.loadFile("index.html");
}

app.whenReady().then(createWindow);