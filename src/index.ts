// @buildertechco/ui - Barrel Export Principal
// Versión: 0.1.0

// ============================================
// UTILIDADES (lib)
// ============================================
export { clsx } from './lib/classnames';
export type { ClassValue } from './lib/classnames';

export { Icon } from './lib/icon';
export type { IconProps, IconName, IconCategory, IconSize } from './lib/icon';

export { Spinner } from './lib/spinner';
export type { SpinnerProps, SpinnerSize } from './lib/spinner';

// ============================================
// COMPONENTES BASE (16)
// ============================================
export { Button } from './components/button';
export type {
  ButtonProps,
  ButtonVariant,
  ButtonSize,
} from './components/button';

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardActions,
} from './components/card';
export type {
  CardProps,
  CardVariant,
  CardPadding,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
  CardActionsProps,
} from './components/card';

export {
  Dialog,
  DialogHeader,
  DialogContent,
  DialogFooter,
  DialogClose,
} from './components/dialog';
export type {
  DialogProps,
  DialogSize,
  DialogPlacement,
  DialogHeaderProps,
  DialogContentProps,
  DialogFooterProps,
  DialogCloseProps,
} from './components/dialog';

export { Select } from './components/select';
export type {
  SelectProps,
  SelectOption,
  SelectGroup,
  SelectSide,
  SelectAlign,
  SelectPlacement,
} from './components/select';

export { Table } from './components/table';
export type {
  TableProps,
  TableColumn,
  TableVariant,
  TableDensity,
} from './components/table';

export { NavLink } from './components/nav-link';
export type { NavLinkProps } from './components/nav-link';

export { Badge } from './components/badge';
export type { BadgeProps, BadgeVariant, BadgeSize } from './components/badge';

export { TextField } from './components/textfield';
export type {
  TextFieldProps,
  TextFieldVariant,
  TextFieldSize,
} from './components/textfield';

export { EmptyState } from './components/empty-state';
export type {
  EmptyStateProps,
  EmptyStateIllustration,
} from './components/empty-state';

export { LoadingState } from './components/loading-state';
export type {
  LoadingStateProps,
  LoadingStateKind,
} from './components/loading-state';

export { ErrorState } from './components/error-state';
export type {
  ErrorStateProps,
  ErrorStateKind,
  ErrorStateTone,
} from './components/error-state';

export { ErrorPage } from './components/error-page';
export type { ErrorPageProps, ErrorPageCode } from './components/error-page';

export { CopyButton } from './components/copy-button';
export type { CopyButtonProps } from './components/copy-button';

export { BackButton } from './components/back-button';
export type { BackButtonProps } from './components/back-button';

export { ThemeToggle } from './components/theme-toggle';
export type {
  ThemeToggleProps,
  Theme,
  ThemeOption,
} from './components/theme-toggle';

export { Skeleton } from './components/skeleton';
export type { SkeletonProps, SkeletonVariant } from './components/skeleton';

// ============================================
// PRIMITIVAS NATIVAS (7)
// ============================================
export { Label } from './components/label';
export type { LabelProps } from './components/label';

export { Separator } from './components/separator';
export type {
  SeparatorProps,
  SeparatorOrientation,
  SeparatorVariant,
} from './components/separator';

export { Slot } from './components/slot';
export type { SlotProps } from './components/slot';

export {
  Toast,
  ToastProvider,
  ToastViewport,
  useToast,
} from './components/toast';
export type {
  ToastProps,
  ToastProviderProps,
  ToastViewportProps,
  ToastVariant,
  ToastTone,
  ToastPlacement,
} from './components/toast';

export { DropdownMenu } from './components/dropdown-menu';
export type {
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuCheckboxItemProps,
  DropdownMenuRadioItemProps,
  DropdownMenuSeparatorProps,
  DropdownMenuLabelProps,
} from './components/dropdown-menu';

// ============================================
// TIPOGRAFÍA Y LAYOUT (9)
// ============================================
export { Heading } from './components/heading';
export type { HeadingProps, HeadingLevel } from './components/heading';

export { Paragraph } from './components/paragraph';
export type { ParagraphProps } from './components/paragraph';

export { Text } from './components/text';
export type { TextProps, TextSize } from './components/text';

export { Box } from './components/box';
export type {
  BoxProps,
  BoxPadding,
  BoxRadius,
  BoxTag,
  BoxBackground,
  BoxBorderColor,
} from './components/box';

export { Container } from './components/container';
export type { ContainerProps } from './components/container';

export { List } from './components/list';
export type { ListProps } from './components/list';

export { Image } from './components/image';
export type {
  ImageProps,
  ImageFit,
  ImageRatio,
  ImageRadius,
} from './components/image';

export { Avatar } from './components/avatar';
export type {
  AvatarProps,
  AvatarSize,
  AvatarRadius,
} from './components/avatar';

export { Kpi } from './components/kpi';
export type {
  KpiProps,
  KpiSize,
  KpiGoodWhen,
  KpiChangeDirection,
} from './components/kpi';

// ============================================
// FORMULARIOS ADICIONALES (9)
// ============================================
export { TextArea } from './components/textarea';
export type {
  TextAreaProps,
  TextAreaSize,
  TextAreaResize,
} from './components/textarea';

export { Checkbox } from './components/checkbox';
export type { CheckboxProps } from './components/checkbox';

export { Switch } from './components/switch';
export type { SwitchProps, SwitchSize } from './components/switch';

export { Radio, RadioGroup } from './components/radio';
export type {
  RadioProps,
  RadioGroupProps,
  RadioGroupOrientation,
} from './components/radio';

export { NumberField } from './components/number-field';
export type {
  NumberFieldProps,
  NumberFieldSize,
} from './components/number-field';

export { PasswordField } from './components/password-field';
export type {
  PasswordFieldProps,
  PasswordFieldSize,
} from './components/password-field';

export { PhoneField } from './components/phone-field';
export type { PhoneFieldProps, PhoneFieldSize } from './components/phone-field';

export { Slider } from './components/slider';
export type { SliderProps } from './components/slider';

export { FileUpload } from './components/file-upload';
export type { FileUploadProps } from './components/file-upload';

// ============================================
// NAVEGACIÓN (7)
// ============================================
export { LinkButton } from './components/link-button';
export type {
  LinkButtonProps,
  LinkButtonTone,
  LinkButtonEmphasis,
  LinkButtonSize,
} from './components/link-button';

export { ButtonGroup } from './components/button-group';
export type {
  ButtonGroupProps,
  ButtonGroupOrientation,
} from './components/button-group';

export { Tabs, TabsList, TabsTab, TabsPanel } from './components/tabs';
export type {
  TabsProps,
  TabsListProps,
  TabsTabProps,
  TabsPanelProps,
  TabsOrientation,
} from './components/tabs';

export { Breadcrumbs } from './components/breadcrumbs';
export type {
  BreadcrumbsProps,
  BreadcrumbItem,
} from './components/breadcrumbs';

export { Pagination } from './components/pagination';
export type { PaginationProps, PaginationSize } from './components/pagination';

export { Sidebar } from './components/sidebar';
export type { SidebarProps } from './components/sidebar';

export { Steps } from './components/steps';
export type {
  StepsProps,
  StepItem,
  StepsOrientation,
  StepState,
} from './components/steps';

// ============================================
// FEEDBACK Y OVERLAY (7)
// ============================================
export { Progress } from './components/progress';
export type { ProgressProps, ProgressTone } from './components/progress';

export { Alert } from './components/alert';
export type { AlertProps, AlertTone } from './components/alert';

export { StatusNetwork } from './components/status-network';
export type {
  StatusNetworkProps,
  StatusNetworkStatus,
} from './components/status-network';

export { Tooltip } from './components/tooltip';
export type { TooltipProps, TooltipPlacement } from './components/tooltip';

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './components/accordion';
export type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from './components/accordion';

export { Drawer } from './components/drawer';
export type { DrawerProps, DrawerPlacement } from './components/drawer';

export { DownloadButton } from './components/download-button';
export type { DownloadButtonProps } from './components/download-button';

// ============================================
// WIDGETS PRESENTACIONALES (11)
// ============================================
export { ProspectCard } from './components/prospect-card';
export type { ProspectCardProps } from './components/prospect-card';
export { ProspectingFunnel } from './components/prospecting-funnel';
export type { ProspectingFunnelProps } from './components/prospecting-funnel';
export { ResearchQueue } from './components/research-queue';
export type { ResearchQueueProps } from './components/research-queue';
export { ToQualify } from './components/to-qualify';
export type { ToQualifyProps } from './components/to-qualify';
export { TopProspects } from './components/top-prospects';
export type { TopProspectsProps } from './components/top-prospects';
export { RecentActivity } from './components/recent-activity';
export type { RecentActivityProps } from './components/recent-activity';
export { DiscoverySources } from './components/discovery-sources';
export type { DiscoverySourcesProps } from './components/discovery-sources';
export { DataQuality } from './components/data-quality';
export type { DataQualityProps } from './components/data-quality';
export { QualificationDistribution } from './components/qualification-distribution';
export type { QualificationDistributionProps } from './components/qualification-distribution';
export { NoFollowUp } from './components/no-follow-up';
export type { NoFollowUpProps } from './components/no-follow-up';
export { ActiveOrganization } from './components/active-organization';
export type { ActiveOrganizationProps } from './components/active-organization';
