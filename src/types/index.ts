export type PokemonType =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy';

export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type Variant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info';

export type PokemonColorMap = {
  [key in PokemonType]: string;
};

export interface Pokemon {
  id: number;
  name: string;
  types: PokemonType[];
  image?: string;
  description?: string;
}

export interface PokeUITheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  borderRadius: string;
}

export interface BaseComponentProps {
  className?: string;
  id?: string;
  'data-testid'?: string;
}

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  hideCloseButton?: boolean;
  preventCloseOnOverlayClick?: boolean;
  overlayClassName?: string;
  contentClassName?: string;
}

export interface DrawerProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  position?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  hideCloseButton?: boolean;
  preventCloseOnOverlayClick?: boolean;
  overlayClassName?: string;
  contentClassName?: string;
}

export interface DropdownItem {
  id: string;
  label?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  separator?: boolean;
}

export interface DropdownProps extends BaseComponentProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
}

export interface PopoverProps extends BaseComponentProps {
  trigger: React.ReactNode;
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  contentClassName?: string;
  disabled?: boolean;
}

export interface TooltipProps extends BaseComponentProps {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  disabled?: boolean;
}

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>, BaseComponentProps {
  variant?: 'default' | 'outline' | 'filled';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  helperText?: string;
  error?: string;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
}

export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>, BaseComponentProps {
  variant?: 'default' | 'outline' | 'filled';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  helperText?: string;
  error?: string;
  resize?: 'none' | 'both' | 'horizontal' | 'vertical';
}

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>, BaseComponentProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  labelPosition?: 'left' | 'right';
}

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>, BaseComponentProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export interface RadioGroupProps extends BaseComponentProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  direction?: 'horizontal' | 'vertical';
  name?: string;
  children: React.ReactNode;
}

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>, BaseComponentProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  indeterminate?: boolean;
}

export interface CheckboxGroupProps extends BaseComponentProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  direction?: 'horizontal' | 'vertical';
  children: React.ReactNode;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends BaseComponentProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: SelectOption[];
  variant?: 'default' | 'outline' | 'filled';
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  searchable?: boolean;
}

export interface ButtonProps extends BaseComponentProps, React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'hoverable' | 'outlined';
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export interface BadgeProps extends BaseComponentProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  size?: Size;
  pokemonType?: PokemonType;
  children: React.ReactNode;
}

export interface AvatarProps extends BaseComponentProps {
  size?: Size;
  src?: string;
  fallback?: string;
  pokemonType?: PokemonType;
}

export interface AlertProps extends BaseComponentProps {
  variant?: 'success' | 'warning' | 'danger' | 'info';
  closable?: boolean;
  showIcon?: boolean;
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export interface TableColumn {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (value: any, row: any, index: number) => React.ReactNode;
}

export interface TableProps extends BaseComponentProps {
  columns: TableColumn[];
  data: any[];
  sortKey?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (key: string, direction: 'asc' | 'desc') => void;
  pagination?: boolean;
  currentPage?: number;
  pageSize?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
}

export interface PaginationProps extends BaseComponentProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  totalItems?: number;
  showPageNumbers?: boolean;
  disabled?: boolean;
}

export interface DatePickerProps extends BaseComponentProps {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  label?: string;
  helperText?: string;
  error?: string;
}

export interface TabsProps extends BaseComponentProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export interface TabListProps extends BaseComponentProps {
  children: React.ReactNode;
}

export interface TabProps extends BaseComponentProps {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

export interface TabPanelProps extends BaseComponentProps {
  value: string;
  children: React.ReactNode;
}

export interface AccordionProps extends BaseComponentProps {
  type?: 'single' | 'multiple';
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  children: React.ReactNode;
}

export interface AccordionItemProps extends BaseComponentProps {
  value: string;
  children: React.ReactNode;
}

export interface AccordionTriggerProps extends BaseComponentProps {
  children: React.ReactNode;
}

export interface AccordionContentProps extends BaseComponentProps {
  children: React.ReactNode;
}

export interface CarouselProps extends BaseComponentProps {
  autoplay?: boolean;
  autoplayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  children: React.ReactNode;
  initialSlide?: number;
  onSlideChange?: (index: number) => void;
}

export interface BreadcrumbProps extends BaseComponentProps {
  separator?: React.ReactNode;
  children: React.ReactNode;
}

export interface BreadcrumbItemProps extends BaseComponentProps {
  href?: string;
  isCurrent?: boolean;
  children: React.ReactNode;
}
