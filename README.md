# Formant PDF Application

A comprehensive desktop PDF application built with Next.js 14, Electron, and modern web technologies. This application provides Adobe-like PDF editing capabilities including viewing, annotating, editing, form filling, redaction, and OCR functionality.

## Tech Stack

- **Framework**: Next.js 14 (App Router) + Electron
- **Language**: TypeScript
- **UI**: Tailwind CSS + shadcn/ui
- **PDF Rendering**: pdfjs-dist
- **PDF Editing**: pdf-lib
- **OCR**: Tesseract.js
- **State Management**: Zustand
- **Build Tool**: electron-builder

## Features

- ✅ PDF viewing and rendering
- ✅ Basic PDF editing (text, images, pages)
- ✅ Annotation layer (highlight, text, draw, redact)
- ✅ Thumbnails sidebar
- ✅ Search functionality
- ✅ Form filling capabilities
- ✅ Redaction tools
- ✅ OCR integration
- ✅ Cross-platform desktop app

## Development Workflow

### Git Flow

We use a simplified Git flow with the following branches:

- `master` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - Feature development branches
- `hotfix/*` - Critical bug fixes

### Branch Naming Convention

- `feature/pdf-viewer` - New features
- `feature/annotation-layer` - Feature development
- `hotfix/critical-bug` - Emergency fixes

### Getting Started

1. **Clone and setup**:
```bash
git clone <repository>
cd pdf_converter
npm install
```

2. **Development mode**:
```bash
# Start Next.js dev server
npm run dev:next

# Start Electron (in another terminal)
npm run dev:electron

# Or run both concurrently
npm run dev
```

3. **Building**:
```bash
# Build for production
npm run build

# Package Electron app
npm run dist
```

### Development Commands

```bash
# Development
npm run dev              # Run both Next.js and Electron
npm run dev:next         # Next.js dev server only
npm run dev:electron     # Electron only

# Building
npm run build            # Build Next.js app
npm run build:electron   # Build Electron app
npm run dist             # Full build and package

# Linting
npm run lint             # Run ESLint
```

### Project Structure

```
├── electron/                 # Electron main process
│   ├── main.ts              # Main process entry point
│   ├── preload.ts           # Preload script
│   └── tsconfig.json        # Electron TypeScript config
├── src/
│   ├── app/                 # Next.js App Router
│   ├── components/          # React components
│   │   ├── ui/             # shadcn/ui components
│   │   └── pdf/            # PDF-specific components
│   ├── store/              # Zustand stores
│   ├── types/              # TypeScript type definitions
│   └── lib/                # Utility functions
├── public/                  # Static assets
└── dist-electron/          # Built Electron files
```

## Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Test thoroughly
4. Create a pull request to `develop`
5. After review and testing, merge to `develop`
6. When ready for release, merge `develop` to `master`

## License

MIT License - see LICENSE file for details.
