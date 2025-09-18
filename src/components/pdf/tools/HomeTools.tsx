'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Move,
  MousePointer,
  FolderOpen,
  Save,
  Download,
  Printer,
  Mail,
  Copy,
  Scissors,
  ClipboardPaste,
  Undo,
  Redo,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCw
} from 'lucide-react';
import { usePDFStore } from '@/store/pdf-store';

type ToolType = 'hand' | 'select' | 'zoom' | 'highlight' | 'text' | 'draw' | 'shape' | 'note';

interface ToolButtonProps {
  tool?: ToolType;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  activeTool?: ToolType;
  onToolChange?: (tool: ToolType) => void;
}

const ToolButton = ({ 
  tool, 
  icon: Icon, 
  label, 
  onClick,
  disabled = false,
  activeTool,
  onToolChange
}: ToolButtonProps) => (
  <Button
    variant={tool && activeTool === tool ? "default" : "ghost"}
    size="sm"
    onClick={() => {
      if (onClick) onClick();
      if (tool && onToolChange) onToolChange(tool);
    }}
    disabled={disabled}
    className="h-12 px-3 flex flex-col items-center gap-1 min-w-[50px]"
    title={label}
  >
    <Icon className="h-5 w-5" />
    <span className="text-xs leading-none">{label}</span>
  </Button>
);

interface HomeToolsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

export default function HomeTools({ activeTool, onToolChange }: HomeToolsProps) {
  const { scale, setScale, rotation, setRotation } = usePDFStore();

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

  return (
    <div className="flex items-center gap-1">
      {/* File Operations */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">File</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={FolderOpen} label="Open" />
          <ToolButton icon={Save} label="Save" />
          <ToolButton icon={Download} label="Save As" />
          <ToolButton icon={Printer} label="Print" />
          <ToolButton icon={Mail} label="Email" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Clipboard */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Clipboard</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={Copy} label="Copy" />
          <ToolButton icon={Scissors} label="Cut" />
          <ToolButton icon={ClipboardPaste} label="Paste" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* History */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">History</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={Undo} label="Undo" />
          <ToolButton icon={Redo} label="Redo" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Tools */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Tools</div>
        <div className="flex items-center gap-1">
          <ToolButton 
            tool="hand" 
            icon={Move} 
            label="Hand" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
          <ToolButton 
            tool="select" 
            icon={MousePointer} 
            label="Select" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
          <ToolButton icon={Search} label="Find" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* View */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Zoom</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={ZoomOut} label="Zoom Out" onClick={handleZoomOut} />
          <div className="px-2 py-1 text-sm font-medium min-w-[60px] text-center bg-gray-50 rounded border">
            {Math.round(scale * 100)}%
          </div>
          <ToolButton icon={ZoomIn} label="Zoom In" onClick={handleZoomIn} />
          <ToolButton icon={RotateCw} label="Rotate" onClick={handleRotate} />
        </div>
      </div>
    </div>
  );
}
