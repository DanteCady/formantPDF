'use client';

import dynamic from 'next/dynamic';

interface PDFRendererProps {
  fileData: Uint8Array | null;
}

// Dynamically import PDFCanvas to avoid SSR issues with PDF.js
const PDFCanvas = dynamic(() => import('./PDFCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading PDF Library...</p>
      </div>
    </div>
  )
});

export default function PDFRenderer({ fileData }: PDFRendererProps) {
  return <PDFCanvas fileData={fileData} />;
}
