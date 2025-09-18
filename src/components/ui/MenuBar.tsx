'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  File,
  Edit,
  Eye,
  HelpCircle,
  Settings,
  Save,
  FolderOpen,
  Printer,
  Mail,
  Download,
  Upload,
  Copy,
  Scissors,
  Clipboard,
  Undo,
  Redo,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Grid3X3,
  List,
  Maximize,
  Minimize,
  Info
} from 'lucide-react';

interface MenuBarProps {
  onOpenFile?: () => void;
  onSaveFile?: () => void;
  onPrint?: () => void;
  onEmail?: () => void;
  onExport?: () => void;
  onImport?: () => void;
  onCopy?: () => void;
  onCut?: () => void;
  onPaste?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onSearch?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onRotate?: () => void;
  onThumbnails?: () => void;
  onFullScreen?: () => void;
  onSettings?: () => void;
  onAbout?: () => void;
}

export default function MenuBar({
  onOpenFile,
  onSaveFile,
  onPrint,
  onEmail,
  onExport,
  onImport,
  onCopy,
  onCut,
  onPaste,
  onUndo,
  onRedo,
  onSearch,
  onZoomIn,
  onZoomOut,
  onRotate,
  onThumbnails,
  onFullScreen,
  onSettings,
  onAbout,
}: MenuBarProps) {
  return (
    <div className="flex items-center bg-white border-b border-gray-200 px-4 py-1 text-sm">
      {/* File Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 px-2 text-sm font-normal">
            File
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem onClick={onOpenFile}>
            <FolderOpen className="h-4 w-4 mr-2" />
            Open
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onSaveFile}>
            <Save className="h-4 w-4 mr-2" />
            Save
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onImport}>
            <Upload className="h-4 w-4 mr-2" />
            Import
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onPrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onEmail}>
            <Mail className="h-4 w-4 mr-2" />
            Email
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Edit Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 px-2 text-sm font-normal">
            Edit
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem onClick={onUndo}>
            <Undo className="h-4 w-4 mr-2" />
            Undo
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onRedo}>
            <Redo className="h-4 w-4 mr-2" />
            Redo
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onCut}>
            <Scissors className="h-4 w-4 mr-2" />
            Cut
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onCopy}>
            <Copy className="h-4 w-4 mr-2" />
            Copy
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onPaste}>
            <Clipboard className="h-4 w-4 mr-2" />
            Paste
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* View Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 px-2 text-sm font-normal">
            View
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem onClick={onZoomIn}>
            <ZoomIn className="h-4 w-4 mr-2" />
            Zoom In
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onZoomOut}>
            <ZoomOut className="h-4 w-4 mr-2" />
            Zoom Out
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onRotate}>
            <RotateCw className="h-4 w-4 mr-2" />
            Rotate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onThumbnails}>
            <Grid3X3 className="h-4 w-4 mr-2" />
            Thumbnails
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onFullScreen}>
            <Maximize className="h-4 w-4 mr-2" />
            Full Screen
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Tools Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 px-2 text-sm font-normal">
            Tools
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem onClick={onSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <File className="h-4 w-4 mr-2" />
            Annotations
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Edit className="h-4 w-4 mr-2" />
            Text Editor
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Eye className="h-4 w-4 mr-2" />
            Redaction
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Help Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 px-2 text-sm font-normal">
            Help
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          <DropdownMenuItem>
            <HelpCircle className="h-4 w-4 mr-2" />
            User Guide
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Info className="h-4 w-4 mr-2" />
            Keyboard Shortcuts
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onAbout}>
            <Info className="h-4 w-4 mr-2" />
            About
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Settings */}
      <div className="ml-auto">
        <Button variant="ghost" size="sm" onClick={onSettings}>
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
