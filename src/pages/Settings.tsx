import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Sun, Moon, Palette } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { useTheme } from '../lib/themes/themeProvider'

export function Settings() {
  const navigate = useNavigate()
  const { theme, setTheme, isDark } = useTheme()

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
      <header className="sticky top-0 z-10 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] shadow-apple-sm">
        <div className="max-w-4xl mx-auto px-lg py-md flex items-center gap-md">
          <Button
            variant="ghost"
            size="md"
            onClick={() => navigate('/tables')}
            aria-label="Back"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-lg py-lg space-y-lg">
        {/* Theme Settings */}
        <Card className="p-lg">
          <div className="flex items-center gap-2 mb-md">
            <Palette size={20} />
            <h2 className="text-xl font-bold">Appearance</h2>
          </div>

          <div className="space-y-md">
            <div>
              <label className="block text-sm font-medium mb-2">Theme Mode</label>
              <div className="flex gap-2">
                <Button
                  variant={theme === 'light' ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => setTheme('light')}
                  className="flex-1"
                >
                  <Sun size={16} className="mr-2" />
                  Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => setTheme('dark')}
                  className="flex-1"
                >
                  <Moon size={16} className="mr-2" />
                  Dark
                </Button>
                <Button
                  variant={theme === 'system' ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => setTheme('system')}
                  className="flex-1"
                >
                  System
                </Button>
              </div>
            </div>

            <div className="pt-md border-t border-[rgb(var(--border))]">
              <p className="text-sm text-[rgb(var(--muted))]">
                Current theme: <span className="font-medium">{isDark ? 'Dark' : 'Light'}</span>
              </p>
            </div>
          </div>
        </Card>

        {/* About */}
        <Card className="p-lg">
          <h2 className="text-xl font-bold mb-md">About</h2>
          <div className="space-y-2 text-sm">
            <p><span className="font-medium">Version:</span> 1.0.0 (POC)</p>
            <p><span className="font-medium">Built with:</span> React, TypeScript, Tailwind CSS</p>
            <p><span className="font-medium">Design:</span> Apple HIG, WCAG 2.2 AA compliant</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
