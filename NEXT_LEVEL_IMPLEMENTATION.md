# 🚀 Next Level Implementation Guide

## **Immediate Next Steps (Ready to Implement)**

### **1. Dark Mode Toggle (2-3 hours)**

#### **Files to Create/Modify:**

- `src/contexts/ThemeContext.tsx` - Theme state management
- `src/components/DarkModeToggle.tsx` - Toggle component
- `src/app/globals.css` - Dark mode styles
- `src/components/Toolbar.tsx` - Add toggle button

#### **Implementation Steps:**

```typescript
// 1. Create ThemeContext
const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => {},
});

// 2. Add to globals.css
:root {
  --bg-primary: #ffffff;
  --text-primary: #1f2937;
  /* ... light theme variables */
}

[data-theme="dark"] {
  --bg-primary: #1f2937;
  --text-primary: #ffffff;
  /* ... dark theme variables */
}

// 3. Add toggle to Toolbar
<button onClick={toggleTheme}>
  {isDark ? <Sun /> : <Moon />}
</button>
```

### **2. Keyboard Shortcuts (4-6 hours)**

#### **Files to Create/Modify:**

- `src/hooks/useKeyboardShortcuts.ts` - Shortcut handler
- `src/components/MainContent.tsx` - Add shortcut listener
- `src/contexts/ProposalContext.tsx` - Add shortcut actions

#### **Implementation Steps:**

```typescript
// 1. Create keyboard shortcut hook
const useKeyboardShortcuts = () => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 's':
            e.preventDefault();
            saveProposal();
            break;
          case 'z':
            e.preventDefault();
            undo();
            break;
          case 'y':
            e.preventDefault();
            redo();
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);
};
```

### **3. Auto-save System (1-2 days)**

#### **Files to Create/Modify:**

- `src/hooks/useAutoSave.ts` - Auto-save logic
- `src/contexts/ProposalContext.tsx` - Add save functionality
- `src/components/Toolbar.tsx` - Add save indicator

#### **Implementation Steps:**

```typescript
// 1. Create auto-save hook
const useAutoSave = (proposal: ProposalData, delay = 30000) => {
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setIsSaving(true);
      await saveProposal(proposal);
      setLastSaved(new Date());
      setIsSaving(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [proposal, delay]);

  return { lastSaved, isSaving };
};
```

### **4. Loading States & Animations (3-4 hours)**

#### **Files to Create/Modify:**

- `src/components/LoadingSpinner.tsx` - Loading component
- `src/components/SkeletonLoader.tsx` - Skeleton component
- `src/components/PDFPreview.tsx` - Add loading states
- `src/components/Toolbar.tsx` - Add loading indicators

#### **Implementation Steps:**

```typescript
// 1. Create loading components
const LoadingSpinner = () => (
  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
);

const SkeletonLoader = () => (
  <div className="animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
  </div>
);

// 2. Add to PDFPreview
{isLoading ? <SkeletonLoader /> : <PDFContent />}
```

### **5. Error Handling & Validation (2-3 hours)**

#### **Files to Create/Modify:**

- `src/components/ErrorBoundary.tsx` - Error boundary
- `src/components/ErrorMessage.tsx` - Error display
- `src/hooks/useErrorHandler.ts` - Error handling
- `src/utils/validation.ts` - Validation functions

#### **Implementation Steps:**

```typescript
// 1. Create error boundary
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return <ErrorMessage error={this.state.error} />;
    }
    return this.props.children;
  }
}

// 2. Add validation
const validateProposal = (proposal: ProposalData) => {
  const errors = [];
  if (!proposal.title) errors.push('Title is required');
  if (!proposal.client) errors.push('Client name is required');
  return errors;
};
```

---

## **Phase 2: User Management (1-2 weeks)**

### **1. Authentication Setup**

#### **Dependencies to Install:**

```bash
npm install next-auth prisma @prisma/client bcryptjs
npm install -D @types/bcryptjs
```

#### **Files to Create:**

- `src/lib/auth.ts` - NextAuth configuration
- `src/lib/prisma.ts` - Prisma client
- `prisma/schema.prisma` - Database schema
- `src/pages/api/auth/[...nextauth].ts` - Auth API route

#### **Database Schema:**

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  image     String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  proposals Proposal[]
}

model Proposal {
  id          String   @id @default(cuid())
  title       String
  client      String
  content     Json
  isPublished Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  user        User     @relation(fields: [userId], references: [id])
}
```

### **2. User Dashboard**

#### **Files to Create:**

- `src/components/Dashboard.tsx` - Main dashboard
- `src/components/ProposalList.tsx` - List of proposals
- `src/components/ProposalCard.tsx` - Individual proposal card
- `src/pages/dashboard.tsx` - Dashboard page

#### **Implementation Steps:**

```typescript
// 1. Create dashboard component
const Dashboard = () => {
  const { data: session } = useSession();
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    fetchProposals().then(setProposals);
  }, []);

  return (
    <div className="p-6">
      <h1>Welcome back, {session?.user?.name}</h1>
      <ProposalList proposals={proposals} />
    </div>
  );
};
```

---

## **Phase 3: Real-time Collaboration (2-3 weeks)**

### **1. WebSocket Integration**

#### **Dependencies to Install:**

```bash
npm install socket.io socket.io-client
```

#### **Files to Create:**

- `src/lib/socket.ts` - Socket client
- `src/hooks/useSocket.ts` - Socket hook
- `src/contexts/CollaborationContext.tsx` - Collaboration state
- `src/components/CollaborationIndicator.tsx` - User indicators

#### **Implementation Steps:**

```typescript
// 1. Create socket hook
const useSocket = () => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL);
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  return socket;
};

// 2. Add collaboration context
const CollaborationContext = createContext({
  collaborators: [],
  addCollaborator: () => {},
  removeCollaborator: () => {},
});
```

### **2. Comment System**

#### **Files to Create:**

- `src/components/CommentSystem.tsx` - Comment interface
- `src/components/Comment.tsx` - Individual comment
- `src/components/CommentForm.tsx` - Comment input
- `src/types/comments.ts` - Comment types

#### **Implementation Steps:**

```typescript
// 1. Create comment types
interface Comment {
  id: string;
  content: string;
  author: string;
  sectionId: string;
  position: { x: number; y: number };
  createdAt: Date;
  resolved: boolean;
}

// 2. Create comment system
const CommentSystem = ({ sectionId }: { sectionId: string }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="comment-system">
      {comments.map(comment => (
        <Comment key={comment.id} comment={comment} />
      ))}
      {showForm && <CommentForm sectionId={sectionId} />}
    </div>
  );
};
```

---

## **Phase 4: AI Integration (3-4 weeks)**

### **1. OpenAI Integration**

#### **Dependencies to Install:**

```bash
npm install openai
```

#### **Files to Create:**

- `src/lib/openai.ts` - OpenAI client
- `src/hooks/useAI.ts` - AI hook
- `src/components/AIAssistant.tsx` - AI interface
- `src/components/ContentGenerator.tsx` - Content generation

#### **Implementation Steps:**

```typescript
// 1. Create OpenAI client
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 2. Create AI hook
const useAI = () => {
  const generateContent = async (prompt: string, type: string) => {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a professional proposal writer. Generate ${type} content for: ${prompt}`,
        },
      ],
    });

    return response.choices[0].message.content;
  };

  return { generateContent };
};
```

### **2. Smart Templates**

#### **Files to Create:**

- `src/lib/aiTemplates.ts` - AI template generator
- `src/components/TemplateGenerator.tsx` - Template interface
- `src/hooks/useTemplateGenerator.ts` - Template hook

#### **Implementation Steps:**

```typescript
// 1. Create template generator
const generateTemplate = async (industry: string, projectType: string) => {
  const prompt = `Generate a professional proposal template for ${industry} ${projectType} project. Include sections for: introduction, scope, timeline, pricing, and next steps.`;

  const content = await generateContent(prompt, 'proposal');
  return parseTemplate(content);
};
```

---

## **Phase 5: Advanced Features (4-6 weeks)**

### **1. Advanced Export Options**

#### **Dependencies to Install:**

```bash
npm install html2pdf.js jspdf html2canvas
npm install officegen docx
```

#### **Files to Create:**

- `src/utils/exportFormats.ts` - Export utilities
- `src/components/ExportOptions.tsx` - Export interface
- `src/utils/powerpointExport.ts` - PowerPoint export
- `src/utils/wordExport.ts` - Word export

### **2. Analytics Dashboard**

#### **Dependencies to Install:**

```bash
npm install recharts date-fns
```

#### **Files to Create:**

- `src/components/AnalyticsDashboard.tsx` - Analytics interface
- `src/components/Charts.tsx` - Chart components
- `src/hooks/useAnalytics.ts` - Analytics hook
- `src/lib/analytics.ts` - Analytics utilities

---

## **🎯 Implementation Priority**

### **Week 1: Quick Wins**

1. Dark mode toggle
2. Keyboard shortcuts
3. Loading states
4. Error handling

### **Week 2: Foundation**

1. Auto-save system
2. Form validation
3. Accessibility improvements
4. Performance optimization

### **Week 3-4: User Management**

1. Authentication setup
2. User dashboard
3. Proposal persistence
4. File upload system

### **Week 5-6: Collaboration**

1. WebSocket integration
2. Real-time editing
3. Comment system
4. Sharing features

### **Week 7-8: AI Features**

1. OpenAI integration
2. Content generation
3. Smart templates
4. Auto-complete features

---

## **🛠️ Development Environment Setup**

### **Required Environment Variables**

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/voima_proposals"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OpenAI
OPENAI_API_KEY="your-openai-api-key"

# File Storage
AWS_ACCESS_KEY_ID="your-aws-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret"
AWS_S3_BUCKET="your-bucket-name"

# Socket.io
SOCKET_URL="http://localhost:3001"
```

### **Database Setup**

```bash
# Install Prisma
npm install prisma @prisma/client

# Initialize Prisma
npx prisma init

# Generate client
npx prisma generate

# Run migrations
npx prisma db push
```

---

_This implementation guide provides step-by-step instructions for taking your Voima Proposal Builder to the next level. Start with the Quick Wins and work your way through the phases based on your priorities and timeline._
