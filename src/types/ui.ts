// UI State types
export interface EditorState {
  selectedSection: string | null;
  selectedContent: string | null;
  isEditing: boolean;
  showPreview: boolean;
  zoom: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: number;
  duration?: number;
}

export interface ModalState {
  activeModal: string | null;
  modalData: any;
}

export interface SidebarState {
  open: boolean;
  collapsed: boolean;
  width: number;
}

export interface EditorPanelState {
  elementEditorOpen: boolean;
  themeSelectorOpen: boolean;
  containerEditorOpen: boolean;
}

export interface LoadingState {
  loading: boolean;
  saving: boolean;
  exporting: boolean;
}

export interface ErrorState {
  error: string | null;
}

export interface UITheme {
  mode: 'light' | 'dark';
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  fonts: {
    primary: string;
    secondary: string;
    mono: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
}

export interface ExpandedState {
  sections: Set<string>;
  containers: Set<string>;
  nestedContainers: Set<string>;
}

export interface UIPreferences {
  theme: 'light' | 'dark';
  zoom: number;
  showGrid: boolean;
  showRulers: boolean;
  autoSave: boolean;
  notifications: boolean;
  animations: boolean;
  compactMode: boolean;
}

// Component prop types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
  'data-testid'?: string;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps extends BaseComponentProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  label?: string;
  helperText?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export interface SelectProps extends BaseComponentProps {
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  label?: string;
  helperText?: string;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closable?: boolean;
  maskClosable?: boolean;
  footer?: React.ReactNode;
}

export interface TooltipProps extends BaseComponentProps {
  content: string;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click' | 'focus';
  disabled?: boolean;
}

export interface DropdownProps extends BaseComponentProps {
  trigger: React.ReactNode;
  items: Array<{
    key: string;
    label: string;
    icon?: React.ReactNode;
    disabled?: boolean;
    onClick?: () => void;
  }>;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  triggerType?: 'hover' | 'click';
}

// Layout types
export interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export interface UISidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export interface HeaderProps {
  title: string;
  actions?: React.ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export interface ContentProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
}

// Editor types
export interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  autoFocus?: boolean;
  minHeight?: number;
  maxHeight?: number;
}

export interface RichTextEditorProps extends EditorProps {
  toolbar?: boolean;
  formats?: string[];
  onSelectionChange?: (selection: any) => void;
}

export interface CodeEditorProps extends EditorProps {
  language?: string;
  theme?: string;
  lineNumbers?: boolean;
  minimap?: boolean;
  wordWrap?: boolean;
}

// Form types
export interface FormProps extends BaseComponentProps {
  onSubmit: (data: any) => void;
  onReset?: () => void;
  initialValues?: Record<string, any>;
  validationSchema?: any;
  disabled?: boolean;
}

export interface FormFieldProps extends BaseComponentProps {
  name: string;
  label?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  children: React.ReactNode;
}

// Table types
export interface TableProps extends BaseComponentProps {
  columns: Array<{
    key: string;
    title: string;
    dataIndex: string;
    width?: number;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
    render?: (value: any, record: any, index: number) => React.ReactNode;
  }>;
  data: any[];
  loading?: boolean;
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
  selection?: {
    selectedRowKeys: string[];
    onChange: (selectedRowKeys: string[]) => void;
  };
  onRow?: (
    record: any,
    index: number
  ) => {
    onClick?: () => void;
    onDoubleClick?: () => void;
  };
}

// List types
export interface ListProps extends BaseComponentProps {
  items: any[];
  renderItem: (item: any, index: number) => React.ReactNode;
  loading?: boolean;
  empty?: React.ReactNode;
  pagination?: TableProps['pagination'];
}

// Card types
export interface CardProps extends BaseComponentProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  cover?: React.ReactNode;
  loading?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
}

// Drawer types
export interface DrawerProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  placement?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closable?: boolean;
  maskClosable?: boolean;
  footer?: React.ReactNode;
}

// Tabs types
export interface TabsProps extends BaseComponentProps {
  items: Array<{
    key: string;
    label: string;
    children: React.ReactNode;
    disabled?: boolean;
  }>;
  activeKey?: string;
  onChange?: (key: string) => void;
  type?: 'line' | 'card' | 'editable-card';
  size?: 'sm' | 'md' | 'lg';
}

// Steps types
export interface StepsProps extends BaseComponentProps {
  current: number;
  items: Array<{
    title: string;
    description?: string;
    icon?: React.ReactNode;
    status?: 'wait' | 'process' | 'finish' | 'error';
  }>;
  onChange?: (current: number) => void;
  direction?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
}

// Progress types
export interface ProgressProps extends BaseComponentProps {
  percent: number;
  status?: 'success' | 'exception' | 'active' | 'normal';
  strokeWidth?: number;
  showInfo?: boolean;
  format?: (percent: number) => string;
}

// Badge types
export interface BadgeProps extends BaseComponentProps {
  count?: number;
  dot?: boolean;
  status?: 'success' | 'processing' | 'error' | 'warning' | 'default';
  text?: string;
  color?: string;
  offset?: [number, number];
}

// Avatar types
export interface AvatarProps extends BaseComponentProps {
  src?: string;
  alt?: string;
  size?: number | 'small' | 'large';
  shape?: 'circle' | 'square';
  icon?: React.ReactNode;
}

// Tag types
export interface TagProps extends BaseComponentProps {
  color?: string;
  closable?: boolean;
  onClose?: () => void;
  children: React.ReactNode;
}

// Divider types
export interface DividerProps extends BaseComponentProps {
  orientation?: 'left' | 'right' | 'center';
  type?: 'horizontal' | 'vertical';
  dashed?: boolean;
  plain?: boolean;
  children?: React.ReactNode;
}

// Space types
export interface SpaceProps extends BaseComponentProps {
  direction?: 'horizontal' | 'vertical';
  size?: number | 'small' | 'medium' | 'large';
  align?: 'start' | 'end' | 'center' | 'baseline';
  wrap?: boolean;
  split?: React.ReactNode;
}
