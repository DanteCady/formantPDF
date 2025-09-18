'use client';

import { useEffect, useRef, useState } from 'react';
import { usePDFStore } from '@/store/pdf-store';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import PDF components to avoid SSR issues with PDF.js
const PDFRenderer = dynamic(() => import('./PDFRenderer'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full">
      <div className="text-center text-gray-600">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-lg font-medium mb-2">Loading PDF Library...</p>
      </div>
    </div>
  )
});


interface PDFViewerProps {
  className?: string;
}

export default function PDFViewer({ className }: PDFViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    currentPage,
    totalPages,
    setCurrentPage,
    filePath,
    fileData
  } = usePDFStore();


  // Handle page navigation
  const goToPage = (pageNum: number) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };


  // Load PDF when file changes
  useEffect(() => {
    if (filePath) {
      // For now, we'll skip loading since we need to handle the buffer
      // In a real implementation, we'd load from the buffer stored in the store
      console.log('File path changed:', filePath);
    }
  }, [filePath]);

  return (
    <div className={`flex flex-col h-full bg-gray-50 ${className}`}>
      {/* Page Navigation Bar - Minimal */}
      <div className="flex items-center justify-center p-2 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={previousPage}
            disabled={currentPage <= 1 || isLoading}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <span className="text-sm font-medium min-w-[80px] text-center">
            {currentPage} / {totalPages}
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={nextPage}
            disabled={currentPage >= totalPages || isLoading}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* PDF Canvas Container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-hidden bg-gray-100 p-4"
      >
        <PDFRenderer fileData={fileData} />
      </div>
    </div>
  );
}