'use client';

import { useEffect, useRef, useState } from 'react';
import { usePDFStore } from '@/store/pdf-store';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight,
  Search,
  FileText,
  Download
} from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import PDFRenderer to avoid SSR issues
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
  const [error, setError] = useState<string | null>(null);

  const {
    pdfDocument,
    currentPage,
    totalPages,
    scale,
    rotation,
    setPdfDocument,
    setCurrentPage,
    setScale,
    setRotation,
    setTotalPages,
    filePath,
    fileName
  } = usePDFStore();

  // Load PDF from file path or buffer
  const loadPDF = async (source: string | ArrayBuffer) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;
      
      const loadingTask = pdfjs.getDocument(source);
      const pdf = await loadingTask.promise;
      
      setPdfDocument(pdf);
      setTotalPages(pdf.numPages);
      setCurrentPage(1);
    } catch (err) {
      console.error('Error loading PDF:', err);
      setError('Failed to load PDF file');
    } finally {
      setIsLoading(false);
    }
  };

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

  // Handle zoom
  const handleZoomChange = (value: number[]) => {
    const newScale = value[0] / 100;
    setScale(newScale);
  };

  const zoomIn = () => {
    const newScale = Math.min(scale * 1.2, 3.0);
    setScale(newScale);
  };

  const zoomOut = () => {
    const newScale = Math.max(scale / 1.2, 0.5);
    setScale(newScale);
  };

  // Handle rotation
  const rotateDocument = () => {
    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);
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
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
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

        <div className="flex items-center space-x-4">
          {/* Zoom Controls */}
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={zoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            
            <div className="w-24">
              <Slider
                value={[scale * 100]}
                onValueChange={handleZoomChange}
                max={300}
                min={50}
                step={10}
                className="w-full"
              />
            </div>
            
            <Button variant="outline" size="sm" onClick={zoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-6" />

          {/* Rotation */}
          <Button variant="outline" size="sm" onClick={rotateDocument}>
            <RotateCw className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6" />

          {/* Search */}
          <Button variant="outline" size="sm">
            <Search className="h-4 w-4" />
          </Button>

          {/* Download */}
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
          </Button>
        </div>

        <div className="text-sm text-gray-600">
          {fileName && (
            <span className="flex items-center">
              <FileText className="h-4 w-4 mr-1" />
              {fileName}
            </span>
          )}
        </div>
      </div>

      {/* PDF Canvas Container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-auto bg-gray-100 p-4"
      >
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading PDF...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-red-600">
              <p className="text-lg font-medium mb-2">Error</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {!isLoading && !error && !pdfDocument && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-600">
              <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium mb-2">No PDF Loaded</p>
              <p>Open a PDF file to get started</p>
            </div>
          </div>
        )}

        {pdfDocument && !isLoading && !error && (
          <div className="flex justify-center">
            <PDFRenderer
              pdfDocument={pdfDocument}
              currentPage={currentPage}
              scale={scale}
              rotation={rotation}
            />
          </div>
        )}
      </div>
    </div>
  );
}