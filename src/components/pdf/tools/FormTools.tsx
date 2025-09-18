'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Move,
  MousePointer,
  Type,
  Square,
  Circle,
  CheckSquare,
  List,
  Calendar,
  PenTool,
  Edit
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

interface FormToolsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

export default function FormTools({ activeTool, onToolChange }: FormToolsProps) {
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

      {/* Form Fields */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Form Fields</div>
        <div className="flex items-center gap-1">
          <ToolButton 
            tool="text" 
            icon={Type} 
            label="Text Field" 
            activeTool={activeTool}
            onToolChange={onToolChange}
          />
          <ToolButton icon={CheckSquare} label="Checkbox" />
          <ToolButton icon={Circle} label="Radio" />
          <ToolButton icon={List} label="List Box" />
          <ToolButton icon={Calendar} label="Date" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Signature */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Signature</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={PenTool} label="Sign" />
          <ToolButton icon={Edit} label="Initial" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Buttons */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Interactive</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={Square} label="Button" />
          <ToolButton icon={Circle} label="Submit" />
        </div>
      </div>
    </div>
  );
}
