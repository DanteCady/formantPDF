'use client';

import { useState, useMemo } from 'react';
import { Document, Page } from 'react-pdf';
import { usePDFStore } from '@/store/pdf-store';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function PDFThumbnails() {
  const [thumbnailsLoaded, setThumbnailsLoaded] = useState<Set<number>>(new Set());

  const {
    currentPage,
    totalPages,
    setCurrentPage,
    fileData,
  } = usePDFStore();

  // Memoize the file config and create a copy to avoid ArrayBuffer detachment
  const fileConfig = useMemo(() => {
    if (!fileData) return null;
    // Create a copy of the file data to avoid ArrayBuffer detachment issues
    const dataCopy = new Uint8Array(fileData);
    return { data: dataCopy };
  }, [fileData]);

  // Memoize options to prevent unnecessary re-renders
  const thumbnailOptions = useMemo(() => ({
    verbosity: 0, // Reduce logging for thumbnails
    isEvalSupported: false,
    disableAutoFetch: false,
    disableStream: false,
    disableRange: false,
  }), []);

  const onThumbnailClick = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const onThumbnailLoad = (pageNumber: number) => {
    setThumbnailsLoaded(prev => new Set([...prev, pageNumber]));
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    console.log('Thumbnails: Document loaded with', numPages, 'pages');
  };

  if (!fileData || totalPages === 0) {
    return (
      <div className="p-4 text-center text-gray-500 text-sm">
        Thumbnails will appear here
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-2 border-b border-gray-200 bg-gray-50">
        <h4 className="text-xs font-medium text-gray-700 uppercase tracking-wide">Pages</h4>
      </div>
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-2 space-y-2">
        <Document
          file={fileConfig}
          onLoadSuccess={onDocumentLoadSuccess}
          options={thumbnailOptions}
        >
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isCurrentPage = pageNumber === currentPage;
            
            return (
              <div
                key={pageNumber}
                className={`
                  relative cursor-pointer border-2 rounded-lg overflow-hidden mb-2
                  transition-all duration-200 hover:shadow-md
                  ${isCurrentPage 
                    ? 'border-blue-500 shadow-lg ring-2 ring-blue-200' 
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
                onClick={() => onThumbnailClick(pageNumber)}
              >
                <Page
                  pageNumber={pageNumber}
                  scale={0.2} // Small scale for thumbnails
                  onLoadSuccess={() => onThumbnailLoad(pageNumber)}
                  className="w-full"
                  loading={
                    <div className="w-full h-32 bg-gray-100 flex items-center justify-center">
                      <div className="text-xs text-gray-500">Loading...</div>
                    </div>
                  }
                />
                
                {/* Page number overlay */}
                <div className="absolute bottom-1 left-1 bg-black bg-opacity-70 text-white text-xs px-1 py-0.5 rounded">
                  {pageNumber}
                </div>
                
                {/* Current page indicator */}
                {isCurrentPage && (
                  <div className="absolute top-1 right-1 bg-blue-500 text-white text-xs px-1 py-0.5 rounded">
                    Current
                  </div>
                )}
              </div>
            );
          })}
        </Document>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
