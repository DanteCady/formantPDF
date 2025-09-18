'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Move,
  MousePointer,
  Highlighter,
  Type,
  PenTool,
  Square,
  Circle,
  ArrowRight,
  StickyNote,
  ChevronDown,
  MessageSquare,
  FileText,
  Underline,
  Strikethrough,
  Shield,
  Image
} from 'lucide-react';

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

interface CommentToolsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

export default function CommentTools({ activeTool, onToolChange }: CommentToolsProps) {
  const [showShapeMenu, setShowShapeMenu] = useState(false);

  return (
    <div className="flex items-center gap-1">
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
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Annotations */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Annotations</div>
        <div className="flex items-center gap-1">
          <ToolButton 
            tool="highlight" 
            icon={Highlighter} 
            label="Highlight" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
          <ToolButton icon={Underline} label="Underline" />
          <ToolButton icon={Strikethrough} label="Strikeout" />
          <ToolButton 
            tool="note" 
            icon={StickyNote} 
            label="Note" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Drawing */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Drawing</div>
        <div className="flex items-center gap-1">
          <ToolButton 
            tool="draw" 
            icon={PenTool} 
            label="Pencil" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
          
          {/* Shape Tools Dropdown */}
          <div className="relative">
            <Button
              variant={activeTool === 'shape' ? "default" : "ghost"}
              size="sm"
              onClick={() => {
                setShowShapeMenu(!showShapeMenu);
                onToolChange('shape');
              }}
              className="h-12 px-3 flex flex-col items-center gap-1 min-w-[50px]"
            >
              <div className="flex items-center">
                <Square className="h-5 w-5" />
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
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Typewriter & Stamps */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Insert</div>
        <div className="flex items-center gap-1">
          <ToolButton 
            tool="text" 
            icon={Type} 
            label="Typewriter" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
          <ToolButton icon={Shield} label="Stamp" />
          <ToolButton icon={Image} label="Image" />
        </div>
      </div>
    </div>
  );
}
