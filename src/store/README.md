# Redux Store Structure

This directory contains the Redux store configuration for the Voima Proposal Builder application.

## Structure

```
store/
├── index.ts              # Main store configuration and selectors
├── hooks.ts              # Typed Redux hooks
├── StoreProvider.tsx     # Redux Provider wrapper
├── ui/
│   └── uiSlice.ts        # UI state management
├── api/
│   └── apiSlice.ts       # API state management
└── proposal/
    └── proposalSlice.ts  # Proposal data management
```

## Store Slices

### UI Slice (`ui/uiSlice.ts`)

Manages UI-related state including:

- Editor state (selected section, content, editing mode, preview, zoom)
- Sidebar states (open/closed, element editor, theme selector)
- Loading states and error handling
- Notifications system

### API Slice (`api/apiSlice.ts`)

Manages API-related state including:

- Proposal data persistence
- Loading states for API operations
- Error handling
- Auto-save functionality
- Export operations

### Proposal Slice (`proposal/proposalSlice.ts`)

Manages proposal data including:

- Proposal metadata and settings
- Sections management (CRUD operations)
- Content management (CRUD operations)
- Container management (CRUD operations)
- Theme and styling

## Usage

### Using Redux Hooks

```typescript
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectProposalData, selectEditorState } from '@/store';

function MyComponent() {
  const dispatch = useAppDispatch();
  const proposal = useAppSelector(selectProposalData);
  const editorState = useAppSelector(selectEditorState);

  // Dispatch actions
  dispatch(setSelectedSection('section-id'));
}
```

### Using the Proposal Context (Backward Compatibility)

The `ReduxProposalContext` provides the same interface as the original `ProposalContext` but uses Redux under the hood:

```typescript
import { useProposal } from '@/contexts/ReduxProposalContext';

function MyComponent() {
  const { proposal, editorState, addSection, updateSection } = useProposal();

  // Use the same API as before
}
```

## Key Features

1. **Centralized State Management**: All application state is managed through Redux
2. **Type Safety**: Full TypeScript support with typed selectors and actions
3. **Backward Compatibility**: Existing components can continue using the `useProposal` hook
4. **Auto-save**: Automatic saving of proposal changes
5. **Error Handling**: Centralized error state management
6. **Performance**: Optimized selectors to prevent unnecessary re-renders

## Migration from Context API

The Redux implementation maintains the same public API as the original Context API, making migration seamless. Components using `useProposal()` will continue to work without changes.

## Future Enhancements

- Add Redux DevTools integration for debugging
- Implement optimistic updates for better UX
- Add middleware for logging and analytics
- Consider adding Redux Persist for state persistence
