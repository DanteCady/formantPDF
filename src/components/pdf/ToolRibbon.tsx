'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Move,
  MousePointer,
  ZoomIn, 
  ZoomOut, 
  RotateCw,
  Maximize,
  Search,
  Bookmark,
  Highlighter,
  Type,
  PenTool,
  Square,
  Circle,
  ArrowRight,
  StickyNote,
  FileText,
  Download,
  Printer,
  Share,
  Settings,
  ChevronDown
} from 'lucide-react';
import { usePDFStore } from '@/store/pdf-store';

type ToolType = 'hand' | 'select' | 'zoom' | 'highlight' | 'text' | 'draw' | 'shape' | 'note';

export default function ToolRibbon() {
  const [activeTool, setActiveTool] = useState<ToolType>('hand');
  const [showShapeMenu, setShowShapeMenu] = useState(false);
  
  const {
    scale,
    rotation,
    setScale,
    setRotation,
    fileName
  } = usePDFStore();

  const handleZoomIn = () => {
    const newScale = Math.min(scale * 1.2, 3.0);
    setScale(newScale);
  };

  const handleZoomOut = () => {
    const newScale = Math.max(scale / 1.2, 0.5);
    setScale(newScale);
  };

  const handleRotate = () => {
    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);
  };

  const handleFitToWidth = () => {
    // This would need container dimensions to calculate proper scale
    setScale(1.0);
  };

  const handleFitToPage = () => {
    // This would need container dimensions to calculate proper scale
    setScale(0.8);
  };

  const ToolButton = ({ 
    tool, 
    icon: Icon, 
    label, 
    onClick,
    disabled = false 
  }: { 
    tool?: ToolType; 
    icon: React.ComponentType<{ className?: string }>; 
    label: string; 
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <Button
      variant={tool && activeTool === tool ? "default" : "ghost"}
      size="sm"
      onClick={() => {
        if (onClick) onClick();
        if (tool) setActiveTool(tool);
      }}
      disabled={disabled}
      className="h-9 px-3 flex flex-col items-center gap-1 min-w-[60px]"
      title={label}
    >
      <Icon className="h-4 w-4" />
      <span className="text-xs leading-none">{label}</span>
    </Button>
  );

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2">
      <div className="flex items-center gap-1">
        {/* Selection Tools */}
        <div className="flex items-center gap-1">
          <ToolButton tool="hand" icon={Move} label="Hand" />
          <ToolButton tool="select" icon={MousePointer} label="Select" />
        </div>

        <Separator orientation="vertical" className="h-8 mx-2" />

        {/* Zoom Tools */}
        <div className="flex items-center gap-1">
          <ToolButton icon={ZoomOut} label="Zoom Out" onClick={handleZoomOut} />
          <div className="px-2 py-1 text-sm font-medium min-w-[60px] text-center bg-gray-50 rounded border">
            {Math.round(scale * 100)}%
          </div>
          <ToolButton icon={ZoomIn} label="Zoom In" onClick={handleZoomIn} />
          <ToolButton icon={Maximize} label="Fit Width" onClick={handleFitToWidth} />
        </div>

        <Separator orientation="vertical" className="h-8 mx-2" />

        {/* View Tools */}
        <div className="flex items-center gap-1">
          <ToolButton icon={RotateCw} label="Rotate" onClick={handleRotate} />
        </div>

        <Separator orientation="vertical" className="h-8 mx-2" />

        {/* Annotation Tools */}
        <div className="flex items-center gap-1">
          <ToolButton tool="highlight" icon={Highlighter} label="Highlight" />
          <ToolButton tool="text" icon={Type} label="Text" />
          <ToolButton tool="draw" icon={PenTool} label="Draw" />
          
          {/* Shape Tools Dropdown */}
          <div className="relative">
            <Button
              variant={activeTool === 'shape' ? "default" : "ghost"}
              size="sm"
              onClick={() => {
                setShowShapeMenu(!showShapeMenu);
                setActiveTool('shape');
              }}
              className="h-9 px-3 flex flex-col items-center gap-1 min-w-[60px]"
            >
              <div className="flex items-center">
                <Square className="h-4 w-4" />
                <ChevronDown className="h-3 w-3 ml-1" />
              </div>
              <span className="text-xs leading-none">Shapes</span>
            </Button>
            
            {showShapeMenu && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 min-w-[120px]">
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Square className="h-4 w-4 mr-2" />
                  Rectangle
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <Circle className="h-4 w-4 mr-2" />
                  Circle
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Arrow
                </Button>
              </div>
            )}
          </div>
          
          <ToolButton tool="note" icon={StickyNote} label="Note" />
        </div>

        <Separator orientation="vertical" className="h-8 mx-2" />

        {/* Search & Navigation */}
        <div className="flex items-center gap-1">
          <ToolButton icon={Search} label="Search" />
          <ToolButton icon={Bookmark} label="Bookmarks" />
        </div>

        <Separator orientation="vertical" className="h-8 mx-2" />

        {/* File Operations */}
        <div className="flex items-center gap-1">
          <ToolButton icon={Printer} label="Print" />
          <ToolButton icon={Download} label="Download" />
          <ToolButton icon={Share} label="Share" />
        </div>

        <div className="flex-1" />

        {/* Right Side - File Info & Settings */}
        <div className="flex items-center gap-2">
          {fileName && (
            <div className="flex items-center text-sm text-gray-600">
              <FileText className="h-4 w-4 mr-1" />
              <span className="max-w-[200px] truncate">{fileName}</span>
            </div>
          )}
          <ToolButton icon={Settings} label="Settings" />
        </div>
      </div>
    </div>
  );
}
