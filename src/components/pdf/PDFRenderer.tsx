'use client';

import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

interface PDFRendererProps {
  pdfDocument: any;
  currentPage: number;
  scale: number;
  rotation: number;
  onRenderComplete?: () => void;
}

export default function PDFRenderer({ 
  pdfDocument, 
  currentPage, 
  scale, 
  rotation, 
  onRenderComplete 
}: PDFRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const renderPage = async () => {
    if (!pdfDocument || !canvasRef.current) return;

    try {
      const page = await pdfDocument.getPage(currentPage);
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (!context) return;

      // Calculate viewport with rotation
      let viewport = page.getViewport({ scale });
      
      if (rotation !== 0) {
        viewport = page.getViewport({ scale, rotation: rotation * Math.PI / 180 });
      }

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      const renderContext = {
        canvasContext: context,
        viewport: viewport,
      };

      await page.render(renderContext).promise;
      onRenderComplete?.();
    } catch (error) {
      console.error('Error rendering page:', error);
    }
  };

  useEffect(() => {
    renderPage();
  }, [pdfDocument, currentPage, scale, rotation]);

  return (
    <canvas
      ref={canvasRef}
      className="max-w-full max-h-full"
      style={{ display: 'block', margin: '0 auto' }}
    />
  );
}
