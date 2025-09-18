import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
  openFile: () => ipcRenderer.invoke("file:open"),
  saveFile: (payload: { suggestedName?: string; bytes: ArrayBuffer }) => ipcRenderer.invoke("file:save", payload),
  saveAsFile: (payload: { suggestedName?: string; bytes: ArrayBuffer }) => ipcRenderer.invoke("file:save-as", payload)
});
