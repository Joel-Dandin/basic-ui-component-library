import {
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  Edit2,
  Info,
  Menu as MenuIcon,
  Minus,
  Monitor,
  Moon,
  PauseCircle,
  PlayCircle,
  Plus,
  Search,
  Settings,
  Share2,
  SkipForward,
  Star,
  Sun,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react'
import * as React from 'react'
import { Accordion } from './components/accordion'
import { AlertDialog } from './components/alert-dialog'
import { Autocomplete } from './components/autocomplete'
import { Avatar } from './components/avatar'
import { Button } from './components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './components/card'
import { Checkbox } from './components/checkbox'
import { CheckboxGroup } from './components/checkbox-group'
import { Collapsible } from './components/collapsible'
import { Combobox } from './components/combobox'
import { ContextMenu } from './components/context-menu'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from './components/dialog'
import { Field } from './components/field'
import { Fieldset } from './components/fieldset'
import { Form } from './components/form'
import { Input } from './components/input'
import { Menu } from './components/menu'
import { Meter } from './components/meter'
import { NumberField } from './components/number-field'
import { Popover } from './components/popover'
import { PreviewCard } from './components/preview-card'
import { Progress } from './components/progress'
import { RadioGroup, RadioGroupItem } from './components/radio-group'
import { ScrollArea } from './components/scroll-area'
import { Select } from './components/select'
import { Separator } from './components/separator'
import { Slider } from './components/slider'
import { Switch } from './components/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/tabs'
import { ThemeProvider, useTheme } from './components/theme-provider'
import { Toast, useToast } from './components/toast'
import { Toggle } from './components/toggle'
import { ToggleGroup } from './components/toggle-group'
import { Toolbar } from './components/toolbar'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './components/tooltip'
import {
  ChartContainer,
  ChartTooltip,
  ChartGrid,
  ChartXAxis,
  ChartYAxis,
  ChartLegend,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from './components/chart'
import { getAutoColor, getColorArray } from './lib/chart-config'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex items-center gap-2 rounded-md border border-grey-300 dark:border-grey-700 p-1">
      <Button
        variant={theme === 'light' ? 'primary' : 'tertiary'}
        size="sm"
        onClick={() => setTheme('light')}
        aria-label="Light mode"
      >
        <Sun className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === 'dark' ? 'primary' : 'tertiary'}
        size="sm"
        onClick={() => setTheme('dark')}
        aria-label="Dark mode"
      >
        <Moon className="h-4 w-4" />
      </Button>
      <Button
        variant={theme === 'system' ? 'primary' : 'tertiary'}
        size="sm"
        onClick={() => setTheme('system')}
        aria-label="System theme"
      >
        <Monitor className="h-4 w-4" />
      </Button>
    </div>
  )
}

function DemoContent() {
  const toastManager = useToast()
  const { resolvedTheme } = useTheme()

  // Form state
  const [notifications, setNotifications] = React.useState(true)
  const [marketing, setMarketing] = React.useState(false)
  const [selectAll, setSelectAll] = React.useState<boolean | 'indeterminate'>('indeterminate')
  const [selectedItems, setSelectedItems] = React.useState<string[]>(['notifications', 'updates'])
  const [selectedSize, setSelectedSize] = React.useState<string>('m')
  const [emailValue, setEmailValue] = React.useState('')
  const [selectedFruit, setSelectedFruit] = React.useState<string>('apple')
  const [comboboxValue, setComboboxValue] = React.useState<string | null>(null)
  const [autocompleteValue, setAutocompleteValue] = React.useState('')

  // UI state
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState('overview')
  const [alignment, setAlignment] = React.useState<string[]>(['left'])

  // Numeric state
  const [sliderValue, setSliderValue] = React.useState([50])
  const [volume, setVolume] = React.useState([75])
  const [quantity, setQuantity] = React.useState(5)
  const [progressValue, setProgressValue] = React.useState(60)

  const tags = [
    'React',
    'TypeScript',
    'Tailwind',
    'Vite',
    'Base UI',
    'Accessibility',
    'Design System',
    'Components',
  ]
  const fruits = [
    'Apple',
    'Banana',
    'Orange',
    'Grape',
    'Mango',
    'Strawberry',
    'Pineapple',
    'Watermelon',
  ]

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgressValue((v) => (v >= 100 ? 0 : v + 1))
    }, 100)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-grey-100 dark:bg-brand-black transition-colors duration-200">
      <header className="border-b border-grey-300 dark:border-grey-700 bg-brand-white dark:bg-grey-900">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-headline-l font-bold text-brand-black dark:text-brand-white">
              Arcadia UI
            </h1>
            <p className="text-body-s text-grey-600 dark:text-grey-400">
              Component Library Showcase
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Design Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Reduced</CardTitle>
                <CardDescription>Minimalism in design—only what matters</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  Every element serves a purpose. No unnecessary decoration or complexity.
                </p>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardHeader>
                <CardTitle>Clear</CardTitle>
                <CardDescription>Hierarchical and intentional structure</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  Visual hierarchy guides the eye with intentional structure.
                </p>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardHeader>
                <CardTitle>Human-Centric</CardTitle>
                <CardDescription>Accessibility and inclusivity first</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  WCAG 2.1 AA compliant, keyboard navigable, screen reader friendly.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">Buttons</h2>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Primary Buttons</CardTitle>
                <CardDescription>High emphasis actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" size="sm">
                    Small
                  </Button>
                  <Button variant="primary" size="md">
                    Medium
                  </Button>
                  <Button variant="primary" size="lg">
                    Large
                  </Button>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Secondary Buttons</CardTitle>
                <CardDescription>Medium emphasis actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button variant="secondary" size="sm">
                    Small
                  </Button>
                  <Button variant="secondary" size="md">
                    Medium
                  </Button>
                  <Button variant="secondary" size="lg">
                    Large
                  </Button>
                  <Button variant="secondary" disabled>
                    Disabled
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tertiary Buttons</CardTitle>
                <CardDescription>Low emphasis actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  <Button variant="tertiary" size="sm">
                    Small
                  </Button>
                  <Button variant="tertiary" size="md">
                    Medium
                  </Button>
                  <Button variant="tertiary" size="lg">
                    Large
                  </Button>
                  <Button variant="tertiary" disabled>
                    Disabled
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>Standard elevation</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  Perfect for grouped content.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" size="sm">
                  Action
                </Button>
              </CardFooter>
            </Card>

            <Card variant="interactive">
              <CardHeader>
                <CardTitle>Interactive</CardTitle>
                <CardDescription>Clickable with hover</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  For navigation elements.
                </p>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated</CardTitle>
                <CardDescription>Pronounced shadow</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  For modals and emphasis.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Inputs & Forms */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Inputs & Forms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Text Input & Field</CardTitle>
                <CardDescription>Form input with labels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Field.Root>
                    <Field.Label>Email</Field.Label>
                    <Field.Control
                      render={
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          value={emailValue}
                          onInput={(e) => setEmailValue((e.target as HTMLInputElement).value)}
                        />
                      }
                    />
                    <Field.Description>We&apos;ll never share your email</Field.Description>
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Password</Field.Label>
                    <Field.Control render={<Input type="password" placeholder="••••••••" />} />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Search</Field.Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-grey-500" />
                      <Field.Control render={<Input placeholder="Search..." className="pl-9" />} />
                    </div>
                  </Field.Root>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Form & Fieldset</CardTitle>
                <CardDescription>Grouped form fields</CardDescription>
              </CardHeader>
              <CardContent>
                <Form onSubmit={(e) => e.preventDefault()}>
                  <Fieldset.Root>
                    <Fieldset.Legend>Account Info</Fieldset.Legend>
                    <div className="space-y-4 mt-4">
                      <Field.Root>
                        <Field.Label>Username</Field.Label>
                        <Field.Control render={<Input placeholder="johndoe" />} />
                      </Field.Root>
                      <Field.Root>
                        <Field.Label>Bio</Field.Label>
                        <Field.Control render={<Input placeholder="About you..." />} />
                      </Field.Root>
                      <Button type="submit" variant="primary" size="sm">
                        Save
                      </Button>
                    </div>
                  </Fieldset.Root>
                </Form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Switch</CardTitle>
                <CardDescription>Toggle controls</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="notifications" className="cursor-pointer">
                      Notifications
                    </label>
                    <Switch
                      id="notifications"
                      checked={notifications}
                      onCheckedChange={setNotifications}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="marketing" className="cursor-pointer">
                      Marketing
                    </label>
                    <Switch id="marketing" checked={marketing} onCheckedChange={setMarketing} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-grey-500">Disabled</span>
                    <Switch checked={true} disabled />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Checkbox & CheckboxGroup</CardTitle>
                <CardDescription>Selection controls</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <Checkbox id="select-all" checked={selectAll} onCheckedChange={setSelectAll} />
                    <label htmlFor="select-all" className="cursor-pointer">
                      Select All
                    </label>
                  </div>
                  <Separator />
                  <CheckboxGroup value={selectedItems} onValueChange={setSelectedItems}>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Checkbox id="item-notifications" value="notifications" />
                        <label htmlFor="item-notifications" className="cursor-pointer text-sm">
                          Notifications
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="item-updates" value="updates" />
                        <label htmlFor="item-updates" className="cursor-pointer text-sm">
                          Updates
                        </label>
                      </div>
                      <div className="flex items-center gap-2">
                        <Checkbox id="item-newsletter" value="newsletter" />
                        <label htmlFor="item-newsletter" className="cursor-pointer text-sm">
                          Newsletter
                        </label>
                      </div>
                    </div>
                  </CheckboxGroup>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Selection Components */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Selection Components
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Select</CardTitle>
                <CardDescription>Dropdown selection</CardDescription>
              </CardHeader>
              <CardContent>
                <Select.Root
                  value={selectedFruit}
                  onValueChange={(val) => setSelectedFruit(val as string)}
                  items={fruits.slice(0, 4).map((fruit) => ({
                    value: fruit.toLowerCase(),
                    label: fruit,
                  }))}
                >
                  <Select.Trigger className="w-full">
                    <Select.Value placeholder="Choose a fruit" />
                    <Select.Icon />
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Positioner>
                      <Select.Popup>
                        <Select.List>
                          {fruits.slice(0, 4).map((fruit) => (
                            <Select.Item key={fruit.toLowerCase()} value={fruit.toLowerCase()}>
                              <Select.ItemText>{fruit}</Select.ItemText>
                              <Select.ItemIndicator />
                            </Select.Item>
                          ))}
                        </Select.List>
                      </Select.Popup>
                    </Select.Positioner>
                  </Select.Portal>
                </Select.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Combobox</CardTitle>
                <CardDescription>Searchable selection</CardDescription>
              </CardHeader>
              <CardContent>
                <Combobox.Root
                  items={fruits}
                  value={comboboxValue}
                  onValueChange={(val) => setComboboxValue(val as string)}
                >
                  <Combobox.Input placeholder="Search fruits..." />
                  <Combobox.Portal>
                    <Combobox.Positioner>
                      <Combobox.Popup>
                        <Combobox.List>
                          {(item: string) => (
                            <Combobox.Item key={item} value={item}>
                              <Combobox.ItemIndicator />
                              {item}
                            </Combobox.Item>
                          )}
                        </Combobox.List>
                      </Combobox.Popup>
                    </Combobox.Positioner>
                  </Combobox.Portal>
                </Combobox.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Autocomplete</CardTitle>
                <CardDescription>Auto-suggest input</CardDescription>
              </CardHeader>
              <CardContent>
                <Autocomplete.Root
                  items={tags}
                  value={autocompleteValue}
                  onValueChange={(val) => setAutocompleteValue(val as string)}
                >
                  <Autocomplete.Input placeholder="Search tags..." />
                  <Autocomplete.Portal>
                    <Autocomplete.Positioner>
                      <Autocomplete.Popup>
                        <Autocomplete.List>
                          {(item: string) => (
                            <Autocomplete.Item key={item} value={item}>{item}</Autocomplete.Item>
                          )}
                        </Autocomplete.List>
                      </Autocomplete.Popup>
                    </Autocomplete.Positioner>
                  </Autocomplete.Portal>
                </Autocomplete.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>RadioGroup</CardTitle>
                <CardDescription>Single selection</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={selectedSize}
                  onValueChange={(val) => setSelectedSize(val as string)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <RadioGroupItem value="s" id="size-s" />
                    <label htmlFor="size-s" className="cursor-pointer">
                      Small
                    </label>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <RadioGroupItem value="m" id="size-m" />
                    <label htmlFor="size-m" className="cursor-pointer">
                      Medium
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="l" id="size-l" />
                    <label htmlFor="size-l" className="cursor-pointer">
                      Large
                    </label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Dialogs & Overlays */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Dialogs & Overlays
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Dialog</CardTitle>
                <CardDescription>Modal dialogs</CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-body-m font-medium transition-colors bg-grey-200 text-brand-black hover:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50 w-full">
                    Open Dialog
                  </DialogTrigger>
                  <DialogPortal>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Profile</DialogTitle>
                        <DialogDescription>Make changes to your profile here</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <Field.Root>
                          <Field.Label>Name</Field.Label>
                          <Field.Control render={<Input placeholder="John Doe" />} />
                        </Field.Root>
                        <Field.Root>
                          <Field.Label>Email</Field.Label>
                          <Field.Control
                            render={<Input type="email" placeholder="john@example.com" />}
                          />
                        </Field.Root>
                      </div>
                      <DialogFooter>
                        <DialogClose>Cancel</DialogClose>
                        <Button variant="primary" onClick={() => setDialogOpen(false)}>
                          Save
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </DialogPortal>
                </Dialog>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>AlertDialog</CardTitle>
                <CardDescription>Confirmation dialogs</CardDescription>
              </CardHeader>
              <CardContent>
                <AlertDialog.Root>
                  <AlertDialog.Trigger className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-body-m font-medium transition-colors bg-grey-200 text-brand-black hover:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50 w-full">
                    Delete Account
                  </AlertDialog.Trigger>
                  <AlertDialog.Portal>
                    <AlertDialog.Backdrop />
                    <AlertDialog.Viewport>
                      <AlertDialog.Popup>
                        <AlertDialog.Title>Are you sure?</AlertDialog.Title>
                        <AlertDialog.Description>
                          This action cannot be undone. This will permanently delete your account.
                        </AlertDialog.Description>
                        <div className="flex justify-end gap-3 mt-6">
                          <AlertDialog.Close>Cancel</AlertDialog.Close>
                          <AlertDialog.Action variant="destructive">Delete</AlertDialog.Action>
                        </div>
                      </AlertDialog.Popup>
                    </AlertDialog.Viewport>
                  </AlertDialog.Portal>
                </AlertDialog.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Popover</CardTitle>
                <CardDescription>Floating panels</CardDescription>
              </CardHeader>
              <CardContent>
                <Popover.Root>
                  <Popover.Trigger className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-body-m font-medium transition-colors bg-grey-200 text-brand-black hover:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50 w-full">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Popover.Trigger>
                  <Popover.Portal>
                    <Popover.Positioner>
                      <Popover.Popup>
                        <Popover.Arrow />
                        <div className="space-y-4">
                          <h4 className="font-semibold">Dimensions</h4>
                          <div className="space-y-2">
                            <Input placeholder="Width" defaultValue="100%" />
                            <Input placeholder="Height" defaultValue="auto" />
                          </div>
                        </div>
                      </Popover.Popup>
                    </Popover.Positioner>
                  </Popover.Portal>
                </Popover.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tooltip</CardTitle>
                <CardDescription>Contextual hints</CardDescription>
              </CardHeader>
              <CardContent>
                <TooltipProvider>
                  <div className="flex gap-4">
                    <Tooltip>
                      <TooltipTrigger className="inline-flex items-center justify-center rounded-md h-8 px-2.5 text-body-m font-medium transition-colors bg-grey-200 text-brand-black hover:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50">
                        <Info className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent>More info</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger className="inline-flex items-center justify-center rounded-md h-8 px-2.5 text-body-m font-medium transition-colors bg-grey-200 text-brand-black hover:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50">
                        <Settings className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent>Settings</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger className="inline-flex items-center justify-center rounded-md h-8 px-2.5 text-body-m font-medium transition-colors bg-grey-200 text-brand-black hover:bg-grey-300 dark:bg-grey-800 dark:text-brand-white dark:hover:bg-grey-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:pointer-events-none disabled:opacity-50">
                        <Bell className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent>Notifications</TooltipContent>
                    </Tooltip>
                  </div>
                </TooltipProvider>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>PreviewCard</CardTitle>
                <CardDescription>Hover previews</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Hover{' '}
                  <PreviewCard.Root>
                    <PreviewCard.Trigger href="#" className="underline">
                      this link
                    </PreviewCard.Trigger>
                    <PreviewCard.Portal>
                      <PreviewCard.Positioner>
                        <PreviewCard.Popup>
                          <PreviewCard.Arrow />
                          <h4 className="font-semibold mb-2">Preview</h4>
                          <p className="text-sm text-grey-600 dark:text-grey-400">
                            Preview content appears on hover
                          </p>
                        </PreviewCard.Popup>
                      </PreviewCard.Positioner>
                    </PreviewCard.Portal>
                  </PreviewCard.Root>{' '}
                  for preview
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Sliders & Progress */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Sliders & Progress
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Slider</CardTitle>
                <CardDescription>Value: {sliderValue[0]}</CardDescription>
              </CardHeader>
              <CardContent>
                <Slider
                  value={sliderValue}
                  onValueChange={(val) => setSliderValue(Array.isArray(val) ? val : [val])}
                  min={0}
                  max={100}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Progress</CardTitle>
                <CardDescription>{progressValue}%</CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={progressValue} max={100} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Meter</CardTitle>
                <CardDescription>Storage</CardDescription>
              </CardHeader>
              <CardContent>
                <Meter.Root value={75} max={100}>
                  <div className="flex justify-between mb-2 text-sm">
                    <Meter.Label>Used</Meter.Label>
                    <Meter.Value />
                  </div>
                  <Meter.Track>
                    <Meter.Indicator />
                  </Meter.Track>
                </Meter.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>NumberField</CardTitle>
                <CardDescription>Qty: {quantity}</CardDescription>
              </CardHeader>
              <CardContent>
                <NumberField.Root
                  value={quantity}
                  onValueChange={(val) => setQuantity(typeof val === 'number' ? val : 0)}
                >
                  <NumberField.Group>
                    <NumberField.Decrement>
                      <Minus className="h-4 w-4" />
                    </NumberField.Decrement>
                    <NumberField.Input />
                    <NumberField.Increment>
                      <Plus className="h-4 w-4" />
                    </NumberField.Increment>
                  </NumberField.Group>
                </NumberField.Root>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Navigation */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Navigation
          </h2>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tabs</CardTitle>
                <CardDescription>Organized content sections</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs
                  value={activeTab}
                  onValueChange={(val: string | number | null) => val && setActiveTab(String(val))}
                >
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    <TabsTrigger value="reports">Reports</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview">
                    <div className="py-6">
                      <h3 className="font-semibold mb-2">Overview</h3>
                      <p className="text-grey-600 dark:text-grey-400">
                        Quick snapshot of key metrics
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="analytics">
                    <div className="py-6">
                      <h3 className="font-semibold mb-2">Analytics</h3>
                      <p className="text-grey-600 dark:text-grey-400">Detailed data insights</p>
                    </div>
                  </TabsContent>
                  <TabsContent value="reports">
                    <div className="py-6">
                      <h3 className="font-semibold mb-2">Reports</h3>
                      <p className="text-grey-600 dark:text-grey-400">
                        Comprehensive activity reports
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="settings">
                    <div className="py-6">
                      <h3 className="font-semibold mb-2">Settings</h3>
                      <p className="text-grey-600 dark:text-grey-400">Configure preferences</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Accordion</CardTitle>
                  <CardDescription>Expandable sections</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion.Root>
                    <Accordion.Item value="item-1">
                      <Accordion.Header>
                        <Accordion.Trigger>What is Arcadia UI?</Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Panel>
                        A comprehensive component library built with Base UI and Tailwind CSS.
                      </Accordion.Panel>
                    </Accordion.Item>
                    <Accordion.Item value="item-2">
                      <Accordion.Header>
                        <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Panel>
                        Yes! WCAG 2.1 AA compliant with keyboard navigation and screen reader
                        support.
                      </Accordion.Panel>
                    </Accordion.Item>
                    <Accordion.Item value="item-3">
                      <Accordion.Header>
                        <Accordion.Trigger>Can I customize it?</Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Panel>
                        Absolutely! Uses Tailwind CSS for easy customization.
                      </Accordion.Panel>
                    </Accordion.Item>
                  </Accordion.Root>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Collapsible</CardTitle>
                  <CardDescription>Toggle visibility</CardDescription>
                </CardHeader>
                <CardContent>
                  <Collapsible.Root>
                    <Collapsible.Trigger className="px-4 py-2 bg-grey-100 dark:bg-grey-700 hover:bg-grey-200 dark:hover:bg-grey-600 rounded-md w-full mb-4 flex items-center justify-center transition-colors">
                      <ChevronRight className="h-4 w-4 mr-2" />
                      Show Details
                    </Collapsible.Trigger>
                    <Collapsible.Panel>
                      <div className="p-4 bg-grey-50 dark:bg-grey-800 rounded-md">
                        <p className="text-sm">
                          Collapsible content for progressive disclosure patterns.
                        </p>
                      </div>
                    </Collapsible.Panel>
                  </Collapsible.Root>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Menus & Toolbars */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Menus & Toolbars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Menu</CardTitle>
                <CardDescription>Dropdown menus</CardDescription>
              </CardHeader>
              <CardContent>
                <Menu.Root>
                  <Menu.Trigger className="px-4 py-2 bg-grey-100 dark:bg-grey-700 hover:bg-grey-200 dark:hover:bg-grey-600 rounded-md w-full flex items-center justify-center transition-colors">
                    <MenuIcon className="h-4 w-4 mr-2" />
                    Actions
                  </Menu.Trigger>
                  <Menu.Portal>
                    <Menu.Positioner>
                      <Menu.Popup>
                        <Menu.Item>
                          <Edit2 className="h-4 w-4 mr-2" />
                          Edit
                        </Menu.Item>
                        <Menu.Item>
                          <Copy className="h-4 w-4 mr-2" />
                          Duplicate
                        </Menu.Item>
                        <Menu.Separator />
                        <Menu.Item>
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </Menu.Item>
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ContextMenu</CardTitle>
                <CardDescription>Right-click menu</CardDescription>
              </CardHeader>
              <CardContent>
                <ContextMenu.Root>
                  <ContextMenu.Trigger>
                    <div className="h-32 flex items-center justify-center border-2 border-dashed border-grey-300 dark:border-grey-700 rounded-md">
                      Right-click here
                    </div>
                  </ContextMenu.Trigger>
                  <ContextMenu.Portal>
                    <ContextMenu.Positioner>
                      <ContextMenu.Popup>
                        <ContextMenu.Item>
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </ContextMenu.Item>
                        <ContextMenu.Item>
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </ContextMenu.Item>
                        <ContextMenu.Separator />
                        <ContextMenu.Item>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </ContextMenu.Item>
                      </ContextMenu.Popup>
                    </ContextMenu.Positioner>
                  </ContextMenu.Portal>
                </ContextMenu.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Toolbar</CardTitle>
                <CardDescription>Action toolbars</CardDescription>
              </CardHeader>
              <CardContent>
                <Toolbar.Root>
                  <Toolbar.Button aria-label="Bold">
                    <strong>B</strong>
                  </Toolbar.Button>
                  <Toolbar.Button aria-label="Italic">
                    <em>I</em>
                  </Toolbar.Button>
                  <Toolbar.Button aria-label="Underline">
                    <u>U</u>
                  </Toolbar.Button>
                  <Toolbar.Separator />
                  <Toolbar.Button aria-label="Copy">
                    <Copy className="h-4 w-4" />
                  </Toolbar.Button>
                </Toolbar.Root>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Toggles & Display */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Toggles & Display
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Toggle</CardTitle>
                <CardDescription>Single toggle</CardDescription>
              </CardHeader>
              <CardContent>
                <Toggle aria-label="Favorite">
                  <Star className="h-4 w-4 mr-2" />
                  Favorite
                </Toggle>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ToggleGroup</CardTitle>
                <CardDescription>Multi-toggle</CardDescription>
              </CardHeader>
              <CardContent>
                <ToggleGroup value={alignment} onValueChange={setAlignment} multiple>
                  <Toggle value="left">Left</Toggle>
                  <Toggle value="center">Center</Toggle>
                  <Toggle value="right">Right</Toggle>
                </ToggleGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Avatar</CardTitle>
                <CardDescription>User profiles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Avatar.Root size="sm">
                    <Avatar.Fallback>JD</Avatar.Fallback>
                  </Avatar.Root>
                  <Avatar.Root size="md">
                    <Avatar.Fallback>AB</Avatar.Fallback>
                  </Avatar.Root>
                  <Avatar.Root size="lg">
                    <Avatar.Fallback>CD</Avatar.Fallback>
                  </Avatar.Root>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Separator</CardTitle>
                <CardDescription>Content dividers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm">Section 1</p>
                  <Separator />
                  <p className="text-sm">Section 2</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Advanced */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Advanced Components
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>ScrollArea</CardTitle>
                <CardDescription>Custom scrollbars</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea.Root className="h-48">
                  <ScrollArea.Viewport>
                    <ScrollArea.Content>
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="py-2 border-b border-grey-200 dark:border-grey-800">
                          Item {i + 1} - Scrollable content
                        </div>
                      ))}
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                  <ScrollArea.Scrollbar orientation="vertical">
                    <ScrollArea.Thumb />
                  </ScrollArea.Scrollbar>
                  <ScrollArea.Corner />
                </ScrollArea.Root>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Toast</CardTitle>
                <CardDescription>Notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      toastManager.add({
                        title: 'Very Long Success Title That Should Wrap Properly',
                        description: 'This is a shorter message to test title wrapping',
                        type: 'success',
                        timeout: 10000, // 10 seconds for testing
                      })
                    }
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Success
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      toastManager.add({
                        title: 'Error',
                        description: 'Something went wrong',
                        type: 'error',
                        timeout: 10000, // 10 seconds for testing
                      })
                    }
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Error
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      toastManager.add({
                        title: 'Info',
                        description: 'This is a very long message to test if the toast width is sufficient to display longer content properly without truncation or layout issues in both visible and hidden states',
                        type: 'loading',
                        timeout: 10000, // 10 seconds for testing
                      })
                    }
                  >
                    <Info className="h-4 w-4 mr-2" />
                    Info
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Media Controls Example</CardTitle>
                <CardDescription>Combined components showcase</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Button variant="secondary" size="sm">
                      <PlayCircle className="h-5 w-5" />
                    </Button>
                    <Button variant="secondary" size="sm">
                      <PauseCircle className="h-5 w-5" />
                    </Button>
                    <Button variant="secondary" size="sm">
                      <SkipForward className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-3">
                    <Volume2 className="h-4 w-4" />
                    <Slider
                      value={volume}
                      onValueChange={(val) => setVolume(Array.isArray(val) ? val : [val])}
                      min={0}
                      max={100}
                      className="flex-1"
                    />
                    <span className="text-sm w-12 text-right">{volume[0]}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Component Stats
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-4xl font-bold text-brand-accent mb-2">37</div>
                <div className="text-sm text-grey-600 dark:text-grey-400">Components</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-4xl font-bold text-brand-accent mb-2">100%</div>
                <div className="text-sm text-grey-600 dark:text-grey-400">Base UI Coverage</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-4xl font-bold text-brand-accent mb-2">AA</div>
                <div className="text-sm text-grey-600 dark:text-grey-400">WCAG Compliant</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center py-6">
                <div className="text-4xl font-bold text-brand-accent mb-2">197KB</div>
                <div className="text-sm text-grey-600 dark:text-grey-400">Gzipped Bundle</div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">Charts</h2>
          <p className="text-body-m text-grey-600 dark:text-grey-400 mb-6">
            Recharts integration with automatic theme-aware coloring and consistent styling
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Line Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Line Chart</CardTitle>
                <CardDescription>Revenue trend over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer variant="ghost" size="md">
                  <LineChart
                    data={[
                      { month: 'Jan', revenue: 4000, profit: 2400, expenses: 1600 },
                      { month: 'Feb', revenue: 3000, profit: 1398, expenses: 1602 },
                      { month: 'Mar', revenue: 5000, profit: 3800, expenses: 1200 },
                      { month: 'Apr', revenue: 4500, profit: 3000, expenses: 1500 },
                      { month: 'May', revenue: 6000, profit: 4800, expenses: 1200 },
                      { month: 'Jun', revenue: 5500, profit: 3900, expenses: 1600 },
                    ]}
                  >
                    <ChartGrid />
                    <ChartXAxis dataKey="month" />
                    <ChartYAxis />
                    <ChartTooltip />
                    <ChartLegend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke={getAutoColor(0, resolvedTheme as any)}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="profit"
                      stroke={getAutoColor(1, resolvedTheme as any)}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="expenses"
                      stroke={getAutoColor(2, resolvedTheme as any)}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Bar Chart</CardTitle>
                <CardDescription>Sales by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer variant="ghost" size="md">
                  <BarChart
                    data={[
                      { category: 'Electronics', sales: 4000 },
                      { category: 'Clothing', sales: 3000 },
                      { category: 'Food', sales: 2000 },
                      { category: 'Books', sales: 2780 },
                      { category: 'Toys', sales: 1890 },
                      { category: 'Sports', sales: 2390 },
                    ]}
                  >
                    <ChartGrid />
                    <ChartXAxis dataKey="category" />
                    <ChartYAxis />
                    <ChartTooltip />
                    <Bar
                      dataKey="sales"
                      fill={getAutoColor(0, resolvedTheme as any)}
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Area Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Area Chart</CardTitle>
                <CardDescription>User growth over quarters</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer variant="ghost" size="md">
                  <AreaChart
                    data={[
                      { quarter: 'Q1', users: 4000, newUsers: 2400 },
                      { quarter: 'Q2', users: 5500, newUsers: 1800 },
                      { quarter: 'Q3', users: 7200, newUsers: 2900 },
                      { quarter: 'Q4', users: 8900, newUsers: 3200 },
                    ]}
                  >
                    <ChartGrid />
                    <ChartXAxis dataKey="quarter" />
                    <ChartYAxis />
                    <ChartTooltip />
                    <ChartLegend />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stackId="1"
                      stroke={getAutoColor(0, resolvedTheme as any)}
                      fill={getAutoColor(0, resolvedTheme as any)}
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="newUsers"
                      stackId="2"
                      stroke={getAutoColor(1, resolvedTheme as any)}
                      fill={getAutoColor(1, resolvedTheme as any)}
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Pie Chart</CardTitle>
                <CardDescription>Market share distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer variant="ghost" size="md">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Product A', value: 400 },
                        { name: 'Product B', value: 300 },
                        { name: 'Product C', value: 200 },
                        { name: 'Product D', value: 278 },
                        { name: 'Product E', value: 189 },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry: any) => {
                        const { name, percent } = entry
                        return `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`
                      }}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[0, 1, 2, 3, 4].map((index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={getAutoColor(index, resolvedTheme as any)}
                        />
                      ))}
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Auto-Color Assignment</CardTitle>
              <CardDescription>
                Charts automatically use theme-aware colors from your design system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  Use <code className="px-2 py-1 bg-grey-200 dark:bg-grey-800 rounded text-body-s">getAutoColor(index, theme)</code> to automatically assign colors based on your brand palette:
                </p>
                <div className="flex gap-2 flex-wrap">
                  {getColorArray(6, resolvedTheme as any).map((color, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-md border border-grey-300 dark:border-grey-700"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-caption text-grey-600 dark:text-grey-400">
                        Color {i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Accessibility Features
          </h2>
          <Card>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">Keyboard Navigation</h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        All elements are keyboard accessible
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">Focus Indicators</h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Clear 2px accent focus rings
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">WCAG 2.1 AA</h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Proper contrast ratios
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">Screen Reader Support</h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Semantic HTML and ARIA
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">Reduced Motion</h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Respects prefers-reduced-motion
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">Base UI Foundation</h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Built on accessible components
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-grey-300 dark:border-grey-700 bg-brand-white dark:bg-grey-900 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-body-s text-grey-600 dark:text-grey-400">
              Arcadia UI — Built with Base UI, Tailwind CSS, and Lucide Icons
            </p>
            <p className="text-caption text-grey-500 dark:text-grey-500 mt-2">
              Following Arcadia Atelier Design System Principles
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ToastRenderer() {
  const { toasts } = useToast()

  return (
    <Toast.Portal>
      <Toast.Viewport>
        {toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast}>
            <Toast.Content>
              {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
              {toast.description && <Toast.Description>{toast.description}</Toast.Description>}
              <Toast.Close />
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  )
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="arcadia-ui-theme">
      <Toast.Provider>
        <DemoContent />
        <ToastRenderer />
      </Toast.Provider>
    </ThemeProvider>
  )
}

export default App
