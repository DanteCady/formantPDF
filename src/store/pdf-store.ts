import { create } from 'zustand';
import { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';

export interface Annotation {
  id: string;
  type: 'highlight' | 'text' | 'draw' | 'redact';
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  text?: string;
  content?: string;
}

export interface PDFState {
  // PDF Document
  pdfDocument: PDFDocumentProxy | null;
  currentPage: number;
  totalPages: number;
  scale: number;
  rotation: number;
  
  // File operations
  filePath: string | null;
  fileName: string | null;
  fileData: Uint8Array | null;
  isModified: boolean;
  
  // UI State
  sidebarOpen: boolean;
  activeTool: 'select' | 'highlight' | 'text' | 'draw' | 'redact' | 'form' | null;
  showThumbnails: boolean;
  showAnnotations: boolean;
  
  // Annotations
  annotations: Annotation[];
  selectedAnnotation: string | null;
  
  // Search
  searchQuery: string;
  searchResults: any[];
  currentSearchIndex: number;
  
  // Actions
  setPdfDocument: (doc: PDFDocumentProxy) => void;
  setCurrentPage: (page: number) => void;
  setScale: (scale: number) => void;
  setRotation: (rotation: number) => void;
  setFilePath: (path: string | null) => void;
  setFileName: (name: string | null) => void;
  setFileData: (data: Uint8Array | null) => void;
  setIsModified: (modified: boolean) => void;
  loadPDF: (source: string | ArrayBuffer) => Promise<void>;
  setSidebarOpen: (open: boolean) => void;
  setActiveTool: (tool: PDFState['activeTool']) => void;
  setShowThumbnails: (show: boolean) => void;
  setShowAnnotations: (show: boolean) => void;
  addAnnotation: (annotation: Annotation) => void;
  updateAnnotation: (id: string, updates: Partial<Annotation>) => void;
  removeAnnotation: (id: string) => void;
  setSelectedAnnotation: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSearchResults: (results: any[]) => void;
  setCurrentSearchIndex: (index: number) => void;
}

export const usePDFStore = create<PDFState>((set, get) => ({
  // Initial state
  pdfDocument: null,
  currentPage: 1,
  totalPages: 0,
  scale: 1.0,
  rotation: 0,
  filePath: null,
  fileName: null,
  fileData: null,
  isModified: false,
  sidebarOpen: true,
  activeTool: null,
  showThumbnails: true,
  showAnnotations: true,
  annotations: [],
  selectedAnnotation: null,
  searchQuery: '',
  searchResults: [],
  currentSearchIndex: 0,
  
  // Actions
  setPdfDocument: (doc) => set({ 
    pdfDocument: doc, 
    totalPages: doc.numPages,
    currentPage: 1 
  }),
  
  setCurrentPage: (page) => set({ currentPage: page }),
  
  setScale: (scale) => set({ scale }),
  
  setRotation: (rotation) => set({ rotation }),
  
  setFilePath: (path) => set({ filePath: path }),
  
  setFileName: (name) => set({ fileName: name }),
  
  setFileData: (data) => set({ fileData: data }),
  
  setIsModified: (modified) => set({ isModified: modified }),
  
  loadPDF: async (source) => {
    try {
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;
      
      const loadingTask = pdfjs.getDocument(source);
      const pdf = await loadingTask.promise;
      
      set({ 
        pdfDocument: pdf, 
        totalPages: pdf.numPages,
        currentPage: 1 
      });
    } catch (error) {
      console.error('Error loading PDF:', error);
      throw error;
    }
  },
  
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  setActiveTool: (tool) => set({ activeTool: tool }),
  
  setShowThumbnails: (show) => set({ showThumbnails: show }),
  
  setShowAnnotations: (show) => set({ showAnnotations: show }),
  
  addAnnotation: (annotation) => set((state) => ({
    annotations: [...state.annotations, annotation]
  })),
  
  updateAnnotation: (id, updates) => set((state) => ({
    annotations: state.annotations.map(ann => 
      ann.id === id ? { ...ann, ...updates } : ann
    )
  })),
  
  removeAnnotation: (id) => set((state) => ({
    annotations: state.annotations.filter(ann => ann.id !== id)
  })),
  
  setSelectedAnnotation: (id) => set({ selectedAnnotation: id }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSearchResults: (results) => set({ searchResults: results }),
  
  setCurrentSearchIndex: (index) => set({ currentSearchIndex: index }),
}));
