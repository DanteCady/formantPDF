'use client';

import { useState, useEffect, useMemo } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { usePDFStore } from '@/store/pdf-store';

// Configure PDF.js worker for react-pdf
if (typeof window !== 'undefined') {
  // Use local worker file to avoid CDN issues and ensure version compatibility
  pdfjs.GlobalWorkerOptions.workerSrc = '/workers/pdf.worker.min.mjs';
  console.log('PDF.js worker configured with local file:', pdfjs.GlobalWorkerOptions.workerSrc);
}

interface PDFCanvasProps {
  fileData: Uint8Array | null;
}

export default function PDFCanvas({ fileData }: PDFCanvasProps) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    currentPage,
    totalPages,
    scale,
    rotation,
    setCurrentPage,
    setTotalPages,
    setScale,
    setRotation,
    setPdfDocument,
  } = usePDFStore();

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    console.log('PDF document loaded successfully, pages:', numPages);
    setTotalPages(numPages);
    setCurrentPage(1);
    setIsLoading(false);
    setError(null);
  };

  const onDocumentLoadError = (error: Error) => {
    console.error('Error loading PDF document:', error);
    setError(`Failed to load PDF file: ${error.message}`);
    setIsLoading(false);
  };

  const onPageLoadError = (error: Error) => {
    console.error('Error loading PDF page:', error);
    setError(`Failed to load PDF page: ${error.message}`);
  };

  const onDocumentLoadProgress = ({ loaded, total }: { loaded: number; total: number }) => {
    console.log(`PDF loading progress: ${loaded}/${total} (${Math.round((loaded / total) * 100)}%)`);
  };

  useEffect(() => {
    if (fileData) {
      console.log('FileData received, size:', fileData.length, 'bytes');
      setIsLoading(true);
      setError(null);
    } else {
      console.log('No fileData provided');
    }
  }, [fileData]);

  // Memoize the file and options to avoid unnecessary re-renders
  const fileConfig = useMemo(() => 
    fileData ? { data: fileData } : null, 
    [fileData]
  );

  const pdfOptions = useMemo(() => ({
    // Add options for better compatibility
    verbosity: 1, // Enable some logging
    isEvalSupported: false,
    disableAutoFetch: false,
    disableStream: false,
    disableRange: false,
  }), []);

  console.log('Rendering PDFCanvas with fileData:', fileData ? `${fileData.length} bytes` : 'null');

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="text-red-500 text-lg mb-4">⚠️</div>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!fileData) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-500">No PDF loaded</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <Document
        file={fileConfig}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={onDocumentLoadError}
        onLoadProgress={onDocumentLoadProgress}
        options={pdfOptions}
      >
        {totalPages > 0 && (
          <Page
            pageNumber={currentPage}
            scale={scale}
            rotate={rotation}
            onLoadError={onPageLoadError}
            className="shadow-lg border border-gray-300 bg-white"
          />
        )}
      </Document>
    </div>
  );
}