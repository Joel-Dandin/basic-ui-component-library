import React from 'react'
import { Moon, Sun, Monitor, Check } from 'lucide-react'
import { Button } from './components/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './components/card'
import { Switch } from './components/switch'
import { Checkbox } from './components/checkbox'
import { ThemeProvider, useTheme } from './components/theme-provider'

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
  const [notifications, setNotifications] = React.useState(true)
  const [marketing, setMarketing] = React.useState(false)
  const [terms, setTerms] = React.useState(false)
  const [selectAll, setSelectAll] = React.useState<boolean | 'indeterminate'>(
    'indeterminate'
  )

  return (
    <div className="min-h-screen bg-grey-100 dark:bg-brand-black transition-colors duration-200">
      {/* Header */}
      <header className="border-b border-grey-300 dark:border-grey-700 bg-brand-white dark:bg-grey-900">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-headline-l font-bold text-brand-black dark:text-brand-white">
                Arcadia UI
              </h1>
              <p className="text-body-s text-grey-600 dark:text-grey-400 mt-1">
                Clarity in Motion — Component Library
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Principles Section */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-4 text-brand-black dark:text-brand-white">
            Design Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Reduced</CardTitle>
                <CardDescription>
                  Calm composition, essential elements, minimal visual noise
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Clear</CardTitle>
                <CardDescription>
                  Confident hierarchy, legible typography, unambiguous messaging
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Human-Centric</CardTitle>
                <CardDescription>
                  Intuitive interactions, inclusive access, emotionally resonant
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Buttons Section */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Buttons
          </h2>
          <Card>
            <CardContent>
              <div className="space-y-8">
                {/* Primary Buttons */}
                <div>
                  <h3 className="text-headline-s mb-4">Primary</h3>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="primary" size="sm">
                      Small Button
                    </Button>
                    <Button variant="primary" size="md">
                      Medium Button
                    </Button>
                    <Button variant="primary" size="lg">
                      Large Button
                    </Button>
                    <Button variant="primary" disabled>
                      Disabled
                    </Button>
                  </div>
                </div>

                {/* Secondary Buttons */}
                <div>
                  <h3 className="text-headline-s mb-4">Secondary</h3>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="secondary" size="sm">
                      Small Button
                    </Button>
                    <Button variant="secondary" size="md">
                      Medium Button
                    </Button>
                    <Button variant="secondary" size="lg">
                      Large Button
                    </Button>
                    <Button variant="secondary" disabled>
                      Disabled
                    </Button>
                  </div>
                </div>

                {/* Tertiary Buttons */}
                <div>
                  <h3 className="text-headline-s mb-4">Tertiary</h3>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="tertiary" size="sm">
                      Small Link
                    </Button>
                    <Button variant="tertiary" size="md">
                      Medium Link
                    </Button>
                    <Button variant="tertiary" size="lg">
                      Large Link
                    </Button>
                    <Button variant="tertiary" disabled>
                      Disabled
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cards Section */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>
                  Standard card with subtle border and padding
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  This is the default card variant with clean, minimal styling.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="primary" size="sm">
                  Learn More
                </Button>
              </CardFooter>
            </Card>

            <Card variant="interactive">
              <CardHeader>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>
                  Entire card is clickable with hover effects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  Hover over this card to see the interactive elevation effect.
                </p>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
                <CardDescription>
                  Card with shadow for visual emphasis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-body-s text-grey-600 dark:text-grey-400">
                  This card uses shadow to create depth and hierarchy.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Form Controls Section */}
        <section className="mb-16">
          <h2 className="text-headline-m mb-6 text-brand-black dark:text-brand-white">
            Form Controls
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Switch Examples */}
            <Card>
              <CardHeader>
                <CardTitle>Switch</CardTitle>
                <CardDescription>
                  Toggle controls with smooth animations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <label
                        htmlFor="notifications"
                        className="text-body-m font-medium cursor-pointer"
                      >
                        Push Notifications
                      </label>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Receive notifications on your device
                      </p>
                    </div>
                    <Switch
                      id="notifications"
                      checked={notifications}
                      onCheckedChange={setNotifications}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label
                        htmlFor="marketing"
                        className="text-body-m font-medium cursor-pointer"
                      >
                        Marketing Emails
                      </label>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Receive emails about new features
                      </p>
                    </div>
                    <Switch
                      id="marketing"
                      checked={marketing}
                      onCheckedChange={setMarketing}
                    />
                  </div>

                  <div className="flex items-center justify-between opacity-50">
                    <div>
                      <label className="text-body-m font-medium">
                        Disabled Switch
                      </label>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        This switch is disabled
                      </p>
                    </div>
                    <Switch checked={true} disabled />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Checkbox Examples */}
            <Card>
              <CardHeader>
                <CardTitle>Checkbox</CardTitle>
                <CardDescription>
                  Selection controls with indeterminate state
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="select-all"
                      checked={selectAll}
                      onCheckedChange={setSelectAll}
                    />
                    <div>
                      <label
                        htmlFor="select-all"
                        className="text-body-m font-medium cursor-pointer"
                      >
                        Select All
                      </label>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Indeterminate state example
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      checked={terms}
                      onCheckedChange={(checked) =>
                        setTerms(checked as boolean)
                      }
                    />
                    <div>
                      <label
                        htmlFor="terms"
                        className="text-body-m font-medium cursor-pointer"
                      >
                        Accept Terms
                      </label>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        I agree to the terms and conditions
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 opacity-50">
                    <Checkbox checked={true} disabled />
                    <div>
                      <label className="text-body-m font-medium">
                        Disabled Checkbox
                      </label>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        This checkbox is disabled
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Accessibility Section */}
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
                      <h3 className="text-body-m font-semibold">
                        Keyboard Navigation
                      </h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        All interactive elements are keyboard accessible
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">
                        Focus Indicators
                      </h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Clear 2px accent-colored focus rings
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">
                        WCAG 2.1 AA Compliant
                      </h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Proper contrast ratios maintained
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">
                        Screen Reader Support
                      </h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Semantic HTML and ARIA attributes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 mb-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">
                        Reduced Motion
                      </h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Respects prefers-reduced-motion preference
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-body-m font-semibold">
                        Base UI Foundation
                      </h3>
                      <p className="text-body-s text-grey-600 dark:text-grey-400">
                        Built on accessible, unstyled components
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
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

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="arcadia-ui-theme">
      <DemoContent />
    </ThemeProvider>
  )
}

export default App
