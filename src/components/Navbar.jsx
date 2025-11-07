import { useEffect } from 'react'
import { Button } from './ui/button'
import { Moon, Sun } from 'lucide-react'

export default function Navbar({ active, onNavigate, theme, onToggleTheme }) {
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="font-semibold">My Portfolio</div>
        <nav className="hidden gap-6 md:flex">
          {links.map(l => (
            <button
              key={l.id}
              onClick={() => onNavigate(l.id)}
              className={`text-sm transition-colors hover:text-foreground ${active === l.id ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button className="md:hidden" onClick={() => onNavigate('contact')}>Contact</Button>
        </div>
      </div>
    </header>
  )
}


