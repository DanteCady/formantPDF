import { app, BrowserWindow, dialog, ipcMain } from "electron";
import path from "path";
import fs from "fs";

const isDev = !app.isPackaged;
let win: BrowserWindow | null = null;

async function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
      sandbox: true
    }
  });

  const url = isDev
    ? "http://localhost:3000"
    : `file://${path.join(__dirname, "../out/index.html")}`;

  await win.loadURL(url);

  if (isDev) win.webContents.openDevTools({ mode: "detach" });
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });

// IPC handlers
ipcMain.handle("file:open", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog(win!, {
    filters: [{ name: "PDF", extensions: ["pdf"] }],
    properties: ["openFile"]
  });
  if (canceled || !filePaths[0]) return null;
  const data = fs.readFileSync(filePaths[0]);
  return { path: filePaths[0], buffer: data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) };
});

ipcMain.handle("file:save", async (_e, payload: { suggestedName?: string; bytes: ArrayBuffer }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(win!, {
    defaultPath: payload.suggestedName ?? "document.pdf",
    filters: [{ name: "PDF", extensions: ["pdf"] }]
  });
  if (canceled || !filePath) return null;
  fs.writeFileSync(filePath, Buffer.from(payload.bytes));
  return { filePath };
});

ipcMain.handle("file:save-as", async (_e, payload: { suggestedName?: string; bytes: ArrayBuffer }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(win!, {
    defaultPath: payload.suggestedName ?? "document.pdf",
    filters: [{ name: "PDF", extensions: ["pdf"] }]
  });
  if (canceled || !filePath) return null;
  fs.writeFileSync(filePath, Buffer.from(payload.bytes));
  return { filePath };
});
