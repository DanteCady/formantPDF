export {};

declare global {
  interface Window {
    electronAPI: {
      openFile: () => Promise<{ path: string; buffer: ArrayBuffer } | null>;
      saveFile: (payload: { suggestedName?: string; bytes: ArrayBuffer }) => Promise<{ filePath: string } | null>;
      saveAsFile: (payload: { suggestedName?: string; bytes: ArrayBuffer }) => Promise<{ filePath: string } | null>;
    };
  }
}
