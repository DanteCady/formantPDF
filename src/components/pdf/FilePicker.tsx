'use client';

import { Button } from '@/components/ui/button';
import { FolderOpen } from 'lucide-react';
import { usePDFStore } from '@/store/pdf-store';
import { invoke } from '@tauri-apps/api/core';

export default function FilePicker() {
  const { setFilePath, setFileName, setFileData, loadPDF } = usePDFStore();

  const handleOpenFile = async () => {
    console.log('Opening file dialog...');
    
    try {
      const result = await invoke('open_file');
      console.log('File dialog result:', result);
      
      if (result) {
        const fileName = result.path.split(/[/\\]/).pop() || 'Unknown';
        console.log('Selected file:', fileName);
        
        // Store file information
        setFilePath(result.path);
        setFileName(fileName);
        
        // Convert the data to Uint8Array for PDF.js
        const fileData = new Uint8Array(result.data);
        setFileData(fileData);
        
        // Load the PDF
        await loadPDF(fileData.buffer);
        console.log('PDF loaded successfully');
      } else {
        console.log('No file selected');
      }
    } catch (error) {
      console.error('Error opening file:', error);
      // Fallback for web development or if Tauri API fails
      console.log('Tauri API error - falling back to demo mode');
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
