'use client';

import PDFViewer from '@/components/pdf/PDFViewer';
import FilePicker from '@/components/pdf/FilePicker';
import MenuBar from '@/components/ui/MenuBar';
import ToolRibbon from '@/components/pdf/ToolRibbon';
import dynamic from 'next/dynamic';

// Dynamically import PDFThumbnails to avoid SSR issues
const PDFThumbnails = dynamic(() => import('@/components/pdf/PDFThumbnails'), {
  ssr: false,
  loading: () => (
    <div className="p-4 text-center text-gray-500 text-sm">
      Loading thumbnails...
    </div>
  )
});

export default function Home() {
  return (
    <div className="h-screen flex flex-col">
      {/* Menu Bar */}
      <MenuBar />
      
      {/* Tool Ribbon */}
      <ToolRibbon />
      
      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200" style={{ display: 'flex', flexDirection: 'column' }}>
          <FilePicker />
          {/* Thumbnails */}
          <div style={{ flex: 1, minHeight: 0 }}>
            <PDFThumbnails />
          </div>
        </aside>
        
        {/* PDF Viewer */}
        <main className="flex-1">
          <PDFViewer />
        </main>
      </div>
    </div>
  );
}
