'use client';

import { Button } from '@/components/ui/button';
import { FolderOpen } from 'lucide-react';
import { usePDFStore } from '@/store/pdf-store';
import { invoke } from '@tauri-apps/api/core';

export default function FilePicker() {
  const { setFilePath, setFileName, setFileData } = usePDFStore();

  const handleOpenFile = async () => {
    console.log('Opening file dialog...');
    console.log('Tauri environment check:', typeof window !== 'undefined' && window.__TAURI__);
    
    // Check if we're in a Tauri environment
    if (typeof window !== 'undefined' && window.__TAURI__) {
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
          
          console.log('PDF file data stored, PDFRenderer will handle loading');
        } else {
          console.log('No file selected');
        }
      } catch (error) {
        console.error('Error opening file:', error);
        // Fallback for web development or if Tauri API fails
        handleWebFallback();
      }
    } else {
      // We're in web mode (Next.js dev server)
      handleWebFallback();
    }
  };
  
  const handleWebFallback = () => {
    console.log('Using web file input fallback...');
    
    // Create a file input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf';
    
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('Selected file:', file.name);
        
        const reader = new FileReader();
        reader.onload = (e) => {
          const arrayBuffer = e.target?.result as ArrayBuffer;
          if (arrayBuffer) {
            const fileData = new Uint8Array(arrayBuffer);
            
            // Store file information
            setFilePath(file.name);
            setFileName(file.name);
            setFileData(fileData);
            
            console.log('PDF file data stored for web mode');
          }
        };
        reader.readAsArrayBuffer(file);
      }
    };
    
    input.click();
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
