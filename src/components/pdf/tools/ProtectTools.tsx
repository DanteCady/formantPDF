'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Move,
  MousePointer,
  Lock,
  Unlock,
  Key,
  Shield,
  Eye,
  EyeOff,
  FileCheck,
  UserCheck,
  PenTool,
  Award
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

interface ProtectToolsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

export default function ProtectTools({ activeTool, onToolChange }: ProtectToolsProps) {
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

      {/* Security */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Security</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={Lock} label="Password" />
          <ToolButton icon={Key} label="Encrypt" />
          <ToolButton icon={Shield} label="Permissions" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Redaction */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Redaction</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={EyeOff} label="Mark" />
          <ToolButton icon={Eye} label="Preview" />
          <ToolButton icon={FileCheck} label="Apply" />
        </div>
      </div>

      <Separator orientation="vertical" className="h-12 mx-3" />

      {/* Digital Signature */}
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-600 px-1">Digital ID</div>
        <div className="flex items-center gap-1">
          <ToolButton icon={PenTool} label="Sign" />
          <ToolButton icon={Award} label="Certify" />
          <ToolButton icon={UserCheck} label="Validate" />
        </div>
      </div>
    </div>
  );
}
