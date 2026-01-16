// Components
export { Button, buttonVariants } from './components/button'
export type { ButtonProps } from './components/button'

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './components/card'
export type { CardProps } from './components/card'

export { Switch } from './components/switch'
export type { SwitchProps } from './components/switch'

export { Checkbox } from './components/checkbox'
export type { CheckboxProps } from './components/checkbox'

export {
  Dialog,
  DialogPortal,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
  DialogCloseButton,
} from './components/dialog'

export { RadioGroup, RadioGroupItem } from './components/radio-group'
export type { RadioGroupProps, RadioGroupItemProps } from './components/radio-group'

export { Slider } from './components/slider'
export type { SliderProps } from './components/slider'

export { Tabs, TabsList, TabsTrigger, TabsContent } from './components/tabs'
export type { TabsProps } from './components/tabs'

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './components/tooltip'

export { Progress } from './components/progress'
export type { ProgressProps } from './components/progress'

export { Separator } from './components/separator'
export type { SeparatorProps } from './components/separator'

export { Input } from './components/input'
export type { InputProps } from './components/input'

export { Select } from './components/select'
export type {
  SelectRootProps,
  SelectTriggerProps,
  SelectValueProps,
  SelectItemProps,
} from './components/select'

export { Popover } from './components/popover'
export type { PopoverRootProps, PopoverTriggerProps, PopoverPopupProps } from './components/popover'

export { AlertDialog } from './components/alert-dialog'
export type {
  AlertDialogRootProps,
  AlertDialogTriggerProps,
  AlertDialogActionProps,
} from './components/alert-dialog'

export { Accordion } from './components/accordion'
export type {
  AccordionRootProps,
  AccordionItemProps,
  AccordionTriggerProps,
} from './components/accordion'

export { Collapsible } from './components/collapsible'
export type {
  CollapsibleRootProps,
  CollapsibleTriggerProps,
  CollapsiblePanelProps,
} from './components/collapsible'

export { Toggle } from './components/toggle'
export type { ToggleProps } from './components/toggle'

export { NumberField } from './components/number-field'
export type {
  NumberFieldRootProps,
  NumberFieldInputProps,
  NumberFieldGroupProps,
} from './components/number-field'

export { Menu } from './components/menu'
export type {
  MenuRootProps,
  MenuTriggerProps,
  MenuItemProps,
  MenuCheckboxItemProps,
  MenuRadioItemProps,
} from './components/menu'

export { Avatar } from './components/avatar'
export type { AvatarRootProps, AvatarImageProps, AvatarFallbackProps } from './components/avatar'

export { CheckboxGroup } from './components/checkbox-group'
export type { CheckboxGroupProps } from './components/checkbox-group'

export { Field } from './components/field'
export type {
  FieldRootProps,
  FieldLabelProps,
  FieldControlProps,
  FieldDescriptionProps,
  FieldErrorProps,
} from './components/field'

export { Fieldset } from './components/fieldset'
export type { FieldsetRootProps, FieldsetLegendProps } from './components/fieldset'

export { Form } from './components/form'
export type { FormProps } from './components/form'

export { Meter } from './components/meter'
export type {
  MeterRootProps,
  MeterLabelProps,
  MeterTrackProps,
  MeterIndicatorProps,
  MeterValueProps,
} from './components/meter'

export { ToggleGroup } from './components/toggle-group'
export type { ToggleGroupProps } from './components/toggle-group'

export { Toolbar } from './components/toolbar'
export type {
  ToolbarRootProps,
  ToolbarButtonProps,
  ToolbarLinkProps,
  ToolbarInputProps,
  ToolbarGroupProps,
  ToolbarSeparatorProps,
} from './components/toolbar'

export { ScrollArea } from './components/scroll-area'
export type {
  ScrollAreaRootProps,
  ScrollAreaViewportProps,
  ScrollAreaContentProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaCornerProps,
} from './components/scroll-area'

export { Toast, useToast, stackedToastManager, anchoredToastManager } from './components/toast'
export type {
  ToastProviderProps,
  ToastRootProps,
  ToastContentProps,
  ToastTitleProps,
  ToastDescriptionProps,
  ToastActionProps,
  ToastCloseProps,
  ToastPositionerProps,
} from './components/toast'

export { ContextMenu } from './components/context-menu'
export type {
  ContextMenuRootProps,
  ContextMenuTriggerProps,
  ContextMenuItemProps,
  ContextMenuCheckboxItemProps,
  ContextMenuRadioItemProps,
  ContextMenuSubmenuTriggerProps,
} from './components/context-menu'

export { Menubar } from './components/menubar'
export type { MenubarProps } from './components/menubar'

export { NavigationMenu } from './components/navigation-menu'
export type {
  NavigationMenuRootProps,
  NavigationMenuListProps,
  NavigationMenuItemProps,
  NavigationMenuTriggerProps,
  NavigationMenuLinkProps,
  NavigationMenuContentProps,
} from './components/navigation-menu'

export { PreviewCard } from './components/preview-card'
export type {
  PreviewCardRootProps,
  PreviewCardTriggerProps,
  PreviewCardPopupProps,
} from './components/preview-card'

export { Autocomplete } from './components/autocomplete'
export type {
  AutocompleteRootProps,
  AutocompleteInputProps,
  AutocompleteItemProps,
  AutocompleteGroupProps,
} from './components/autocomplete'

export { Combobox } from './components/combobox'
export type {
  ComboboxRootProps,
  ComboboxInputProps,
  ComboboxItemProps,
  ComboboxChipsProps,
  ComboboxChipProps,
} from './components/combobox'

export { ThemeProvider, useTheme } from './components/theme-provider'

// Charts
export {
  ChartContainer,
  ChartTooltip,
  ChartGrid,
  ChartXAxis,
  ChartYAxis,
  ChartLegend,
  // Re-exported Recharts components
  LineChart,
  BarChart,
  AreaChart,
  PieChart,
  RadarChart,
  ScatterChart,
  ComposedChart,
  Line,
  Bar,
  Area,
  Pie,
  Radar,
  Scatter,
  Cell,
  RadialBarChart,
  RadialBar,
} from './components/chart'

export type {
  ChartContainerProps,
  ChartTooltipProps,
  ChartGridProps,
  ChartXAxisProps,
  ChartYAxisProps,
  ChartLegendProps,
} from './components/chart'

// Chart utilities
export {
  getChartColors,
  getAutoColor,
  getColorArray,
  defaultChartConfig,
  getResponsiveConfig,
  lightChartColors,
  darkChartColors,
} from './lib/chart-config'

export type { ChartTheme, ChartConfig } from './lib/chart-config'

// Utilities
export { cn } from './lib/utils'
