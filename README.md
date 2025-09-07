# Voima Proposal Builder

A comprehensive, modern proposal builder application built with Next.js, TypeScript, and Tailwind CSS. Create professional proposals with real-time PDF preview, drag-and-drop editing, and advanced export capabilities.

## ✨ Features

### 🎨 Layout & Structure

- **Collapsible Sidebar**: Clean navigation panel with proposal sections
- **Real-time PDF Preview**: Instant preview of your proposal as you edit
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### 📝 Rich Text Editing

- **Advanced Editor**: Powered by Tiptap with full formatting options
- **Text Formatting**: Bold, italic, underline, strikethrough, code
- **Typography**: Multiple heading levels, lists, blockquotes
- **Alignment**: Left, center, right, and justify text alignment
- **Colors**: Text and background color customization
- **Links & Media**: Add links, images, and tables

### 🎯 Content Types

- **Text Content**: Rich text with full formatting
- **Images**: Upload or URL-based images with captions
- **Tables**: Advanced tables with calculations
- **Investment Tables**: Specialized tables with automatic calculations
- **Image + Text**: Combined layouts with flexible positioning
- **Colored Backgrounds**: Custom background sections
- **Spacers & Dividers**: Layout control elements

### 🔄 Drag & Drop

- **Section Reordering**: Drag sections to reorder them
- **Content Management**: Easy content addition and removal
- **Visual Feedback**: Smooth animations and hover states

### 📄 PDF Export

- **High-Quality Export**: Vector-quality PDF generation
- **Page Break Detection**: Smart content splitting across pages
- **Multiple Formats**: A4, A3, Letter support
- **Metadata Embedding**: Title, author, keywords
- **QR Code Integration**: Add contact QR codes

### 🎨 Theming

- **Predefined Themes**: Modern, minimal, dark, professional styles
- **Custom Themes**: Full color and typography customization
- **Live Preview**: See changes instantly
- **Professional Typography**: Multiple font combinations

### ⚡ Advanced Features

- **Auto-save**: Automatic proposal saving
- **Version History**: Track changes over time
- **Multi-language Support**: Internationalization ready
- **QR Code Generator**: Create contact and payment QR codes
- **Investment Calculator**: Built-in pricing calculations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd voima-proposal-builder
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── renderers/         # Content renderers
│   ├── Layout.tsx         # Main layout
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── Toolbar.tsx        # Top toolbar
│   ├── RichTextEditor.tsx # Text editor
│   ├── ContentEditor.tsx  # Content management
│   ├── InvestmentTable.tsx # Investment calculator
│   ├── ThemeSelector.tsx  # Theme customization
│   └── QRCodeGenerator.tsx # QR code creation
├── contexts/              # React contexts
│   └── ProposalContext.tsx # Main state management
├── hooks/                 # Custom hooks
│   └── useDragAndDrop.ts  # Drag and drop logic
├── lib/                   # Utilities
│   └── utils.ts           # Helper functions
├── types/                 # TypeScript types
│   └── index.ts           # Type definitions
└── utils/                 # Additional utilities
    └── pdfExport.ts       # PDF generation
```

## 🎯 Usage

### Creating a Proposal

1. **Select a Section**: Click on any section in the sidebar
2. **Add Content**: Use the "Add Content" button to add different content types
3. **Edit Content**: Click the edit button on any content item
4. **Customize**: Use the toolbar to change themes, add QR codes, etc.
5. **Export**: Click "Export PDF" to generate your proposal

### Content Types

#### Text Content

- Rich text editing with full formatting
- Headings, paragraphs, lists
- Text alignment and colors
- Links and code blocks

#### Images

- Upload from device or use URLs
- Captions and alignment options
- Automatic resizing and optimization

#### Tables

- Standard tables with headers
- Investment tables with calculations
- Automatic subtotal and total calculations
- Currency formatting

#### Investment Tables

- Specialized for pricing proposals
- Automatic quantity × price calculations
- Tax calculations
- Category organization
- Summary cards

### Theming

1. **Access Themes**: Click the palette icon in the toolbar
2. **Choose Predefined**: Select from professional themes
3. **Customize**: Create your own color and font combinations
4. **Preview**: See changes in real-time

### PDF Export

1. **Configure Options**: Set format, orientation, margins
2. **Add Metadata**: Include title, author, keywords
3. **Generate QR Code**: Add contact information
4. **Export**: Download high-quality PDF

## 🛠️ Customization

### Adding New Content Types

1. Create a new renderer in `src/components/renderers/`
2. Add the type to `SectionContent` interface
3. Update the `SectionRenderer` component
4. Add editor support in `ContentEditor`

### Custom Themes

Add new themes to the `predefinedThemes` array in `ThemeSelector.tsx`:

```typescript
{
  id: 'custom-theme',
  name: 'Custom Theme',
  colors: {
    primary: '#your-color',
    secondary: '#your-color',
    // ... other colors
  },
  fonts: {
    heading: 'Your Font',
    body: 'Your Font',
    caption: 'Your Font',
  },
  spacing: {
    section: 32,
    paragraph: 16,
    heading: 24,
  },
}
```

## 📦 Dependencies

### Core

- **Next.js 15**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling

### Editor

- **@tiptap/react**: Rich text editor
- **@tiptap/starter-kit**: Basic editor functionality
- **@tiptap/extension-\***: Additional editor features

### Drag & Drop

- **@dnd-kit/core**: Drag and drop functionality
- **@dnd-kit/sortable**: Sortable lists
- **@dnd-kit/utilities**: Helper utilities

### PDF & Media

- **jspdf**: PDF generation
- **html2canvas**: HTML to canvas conversion
- **qrcode**: QR code generation

### UI Components

- **lucide-react**: Icons
- **@radix-ui/react-\***: Accessible UI components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Tiptap](https://tiptap.dev/) for the rich text editor
- [@dnd-kit](https://dndkit.com/) for drag and drop functionality
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons
- [Radix UI](https://www.radix-ui.com/) for accessible components

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.

---

Built with ❤️ by the Voima Team
