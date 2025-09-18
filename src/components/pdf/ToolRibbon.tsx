'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Settings } from 'lucide-react';
import { usePDFStore } from '@/store/pdf-store';
import HomeTools from './tools/HomeTools';
import CommentTools from './tools/CommentTools';
import ViewTools from './tools/ViewTools';
import FormTools from './tools/FormTools';
import ProtectTools from './tools/ProtectTools';
import AITools from './tools/AITools';

type ToolType = 'hand' | 'select' | 'zoom' | 'highlight' | 'text' | 'draw' | 'shape' | 'note';
type TabType = 'home' | 'comment' | 'view' | 'form' | 'protect' | 'ai';

export default function ToolRibbon() {
  const [activeTool, setActiveTool] = useState<ToolType>('hand');
  const [activeTab, setActiveTab] = useState<TabType>('home');
  
  const { fileName } = usePDFStore();

  const handleToolChange = (tool: ToolType) => {
    setActiveTool(tool);
  };

  return (
    <div className="bg-white border-b border-gray-200">
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabType)} className="w-full">
        {/* Tab Headers */}
        <div className="flex items-center justify-between px-4 py-1 border-b border-gray-100">
          <TabsList className="grid w-fit grid-cols-6 bg-gray-50">
            <TabsTrigger value="home" className="text-xs px-3">Home</TabsTrigger>
            <TabsTrigger value="comment" className="text-xs px-3">Comment</TabsTrigger>
            <TabsTrigger value="view" className="text-xs px-3">View</TabsTrigger>
            <TabsTrigger value="form" className="text-xs px-3">Form</TabsTrigger>
            <TabsTrigger value="protect" className="text-xs px-3">Protect</TabsTrigger>
            <TabsTrigger value="ai" className="text-xs px-3">AI Assistant</TabsTrigger>
          </TabsList>
          
          {/* Right Side - File Info & Settings */}
          <div className="flex items-center gap-2">
            {fileName && (
              <div className="flex items-center text-sm text-gray-600">
                <FileText className="h-4 w-4 mr-1" />
                <span className="max-w-[200px] truncate">{fileName}</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="h-9 px-3 flex flex-col items-center gap-1 min-w-[60px]"
              title="Settings"
            >
              <Settings className="h-4 w-4" />
              <span className="text-xs leading-none">Settings</span>
            </Button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="px-4 py-3">
          <TabsContent value="home" className="mt-0">
            <HomeTools activeTool={activeTool} onToolChange={handleToolChange} />
          </TabsContent>

          <TabsContent value="comment" className="mt-0">
            <CommentTools activeTool={activeTool} onToolChange={handleToolChange} />
          </TabsContent>

          <TabsContent value="view" className="mt-0">
            <ViewTools activeTool={activeTool} onToolChange={handleToolChange} />
          </TabsContent>

          <TabsContent value="form" className="mt-0">
            <FormTools activeTool={activeTool} onToolChange={handleToolChange} />
          </TabsContent>

          <TabsContent value="protect" className="mt-0">
            <ProtectTools activeTool={activeTool} onToolChange={handleToolChange} />
          </TabsContent>

          <TabsContent value="ai" className="mt-0">
            <AITools activeTool={activeTool} onToolChange={handleToolChange} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
