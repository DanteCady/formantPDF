'use client';

import { Button } from '@/components/ui/button';
import { FolderOpen } from 'lucide-react';
import { usePDFStore } from '@/store/pdf-store';

export default function FilePicker() {
  const { setFilePath, setFileName } = usePDFStore();

  const handleOpenFile = async () => {
    if (typeof window !== 'undefined' && window.__TAURI__) {
      try {
        const result = await window.__TAURI__.invoke('open_file');
        if (result) {
          setFilePath(result.path);
          setFileName(result.path.split(/[/\\]/).pop() || 'Unknown');
          
          // Convert the data to ArrayBuffer for PDF.js
          const arrayBuffer = new Uint8Array(result.data).buffer;
          // Store the buffer in the store for PDF loading
          // We'll need to update the store to handle this
        }
      } catch (error) {
        console.error('Error opening file:', error);
      }
    } else {
      // Fallback for web development
      console.log('Tauri API not available - running in web mode');
      // For now, just show a placeholder
      setFilePath('demo.pdf');
      setFileName('demo.pdf');
    }
  };

  return (
    <div className="p-4">
      <Button onClick={handleOpenFile} className="w-full">
        <FolderOpen className="h-4 w-4 mr-2" />
        Open PDF File
      </Button>
    </div>
  );
}
