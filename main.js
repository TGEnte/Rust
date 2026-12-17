const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");
function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1000, height: 820, minWidth: 380,
    backgroundColor: "#1a1816", title: "Rust Rechner",
    icon: path.join(__dirname, "icon-512.png")
  });
  win.loadFile("index.html");
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
