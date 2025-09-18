'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Bot,
  Sparkles,
  MessageSquare,
  FileSearch,
  Languages,
  Wand2,
  Brain,
  Lightbulb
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
    className="h-9 px-3 flex flex-col items-center gap-1 min-w-[60px]"
    title={label}
  >
    <Icon className="h-4 w-4" />
    <span className="text-xs leading-none">{label}</span>
  </Button>
);

interface AIToolsProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
}

export default function AITools({ activeTool, onToolChange }: AIToolsProps) {
  return (
    <div className="flex items-center gap-1">
      {/* AI Analysis Tools */}
      <div className="flex items-center gap-1">
        <ToolButton icon={Bot} label="AI Chat" />
        <ToolButton icon={FileSearch} label="AI Summary" />
        <ToolButton icon={Lightbulb} label="Key Points" />
      </div>

      <Separator orientation="vertical" className="h-8 mx-2" />

      {/* AI Enhancement Tools */}
      <div className="flex items-center gap-1">
        <ToolButton icon={Languages} label="Translate" />
        <ToolButton icon={Wand2} label="Enhance Text" />
        <ToolButton icon={Brain} label="Q&A Mode" />
      </div>

      <Separator orientation="vertical" className="h-8 mx-2" />

      {/* AI Generation Tools */}
      <div className="flex items-center gap-1">
        <ToolButton icon={Sparkles} label="Auto Notes" />
        <ToolButton icon={MessageSquare} label="Generate Quiz" />
      </div>
    </div>
  );
}
