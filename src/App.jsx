import { useEffect, useMemo, useState } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/card'
import { Badge } from './components/ui/badge'
import { Input } from './components/ui/input'
import { Textarea } from './components/ui/textarea'
import Photoimage from './assets/clarisse-jane.jpg'

function App() {
  const [active, setActive] = useState('home')
  const [theme, setTheme] = useState('dark')
  const [filter, setFilter] = useState('all')

  const projects = useMemo(() => ([
    {
      id: 1,
      title: 'CIMCI DESSERT PROJECT',
      description: 'A cool dessert website known for our commitment to quality and customer service.',
      tags: ['javascript', 'html', 'css'],
      url: 'https://github.com/clarissejanepetilla/CIMCI-DESSERT-PROJECT'
    },
    {
      id: 2,
      title: 'Enrollment-System',
      description: 'A simple website for enrollment process.',
      tags: ['java'],
      url: 'https://github.com/clarissejanepetilla/Enrollment-System'
    },
    {
      id: 3,
      title: 'QueuePoint-Project',
      description: 'A functional website that handles document Registrar transactions.',
      tags: ['php', 'html', 'css'],
      url: 'https://github.com/clarissejanepetilla/QueuePoint-Project-main'
    },
  ]), [])

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projects
    return projects.filter(p => p.tags.includes(filter))
  }, [filter, projects])

  useEffect(() => {
    const handler = () => {
      const sections = ['home', 'about', 'projects', 'contact']
      const current = sections.findLast(id => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top <= 80
      })
      if (current && current !== active) setActive(current)
    }
    window.addEventListener('scroll', handler)
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [active])

  useEffect(() => {
    // Sync Tailwind dark mode class to the root element
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-rose-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 transition-colors">
      <Navbar
        active={active}
        onNavigate={(id) => { setActive(id); scrollTo(id) }}
        theme={theme}
        onToggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
      />

      <main className="container space-y-24 py-12">
        {/* Home */}
        <section id="home" className="grid min-h-[calc(100vh-56px)] scroll-mt-24 items-center gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl bg-gradient-to-r from-indigo-600 to-rose-600 dark:from-indigo-300 dark:to-rose-300 bg-clip-text text-transparent">
              Hi, I’m Clarisse Jane Petilla
            </h1>
            <p className="text-muted-foreground">
            I’m a motivated and industrious individual who believes in self-improvement and continuous learning. 
            I always seek opportunities to develop my skills and contribute meaningfully to my surroundings
            </p>
            <div className="flex gap-3">
              <Button onClick={() => scrollTo('projects')}>View Projects</Button>
              <Button variant="outline" onClick={() => scrollTo('contact')}>Contact Me</Button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden dark:border-neutral-800 shadow-lg border">
              <img src={Photoimage} alt="Clarisse Jane" className='w-full h-full object-cover'/>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="grid min-h-[calc(100vh-56px)] scroll-mt-24 items-center gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>About Me</CardTitle>
              <CardDescription className='font-semibold text-purple-700'>I'm a animal lover and I love to travel.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>Hello! I’m <span className='font-semibold bg-gradient-to-r from-indigo-600 to-rose-600 dark:from-indigo-300 dark:to-rose-300 bg-clip-text text-transparent'>Clarisse Jane Petilla</span>, a Bachelor of Science in Computer Science student. 
              I consider myself a motivated and diligent learner who values growth. and continuous learning.
                I’m passionate about programming and technology, and I aspire to use my skills to make a meaningful impact in the tech industry someday. 
                But I also a <span className='font-semibold bg-gradient-to-r from-indigo-600 to-rose-600 dark:from-indigo-300 dark:to-rose-300 bg-clip-text text-transparent'>dog lover</span> and I like playing some instruments, 
                <span className='font-semibold bg-gradient-to-r from-indigo-600 to-rose-600 dark:from-indigo-300 dark:to-rose-300 bg-clip-text text-transparent'> guitar and I loved travel.</span></p>
              <div className="flex flex-wrap gap-2 pt-2">
                <p>Programming Languages: </p>
                <Badge>HTML</Badge>
                <Badge variant="secondary">CSS</Badge>
                <Badge>Python</Badge>
                <Badge variant="secondary">Java</Badge>
                <Badge>C++</Badge>  
                <Badge variant="secondary">Javascript</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Skills & Hobbies</CardTitle>
              <CardDescription className='font-semibold text-purple-700'>What I do day‑to‑day</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
              {['Modeling','Motorcycling','Make-up Artist','Designing','Drawing','Testing','Guitar','Watching Animes','Singing'].map(s => (
                <div key={s} className="rounded-md border px-3 py-2 text-center">{s}</div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6 min-h-[calc(100vh-56px)] scroll-mt-24 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
              <p className="text-sm text-muted-foreground">A few things I’ve worked on recently.</p>
            </div>
            <div className="flex gap-2">
              {['all','java','javascript','html','css','php'].map(f => (
                <Button key={f} variant={filter === f ? 'default' : 'outline'} size="sm" onClick={() => setFilter(f)}>
                  {f}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.slice(0, 4).map(p => (
              <Card key={p.id} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDescription>{p.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline">
                    <a href={p.url} target="_blank" rel="noreferrer">View Source Code</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="grid min-h-[calc(100vh-56px)] scroll-mt-24 items-center gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Contact Me</CardTitle>
              <CardDescription className='font-semibold text-purple-700'>Let’s build something together</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm">Name</label>
                <Input id="name" placeholder="Your name" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm">Email</label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="text-sm">Message</label>
                <Textarea id="message" placeholder="How can I help?" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => alert('Thanks! I will reply soon.')}>Send</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Elsewhere</CardTitle>
              <CardDescription className='font-semibold text-purple-700'>Find me on the web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <a className="block text-primary underline-offset-4 hover:underline" href="https://github.com/clarissejanepetilla" target="_blank" rel="noreferrer">GitHub</a>
              <a className="block text-primary underline-offset-4 hover:underline" href="https://web.facebook.com/clarissejane.petilla.3/" target="_blank" rel="noreferrer">Facebook</a>
              <a className="block text-primary underline-offset-4 hover:underline" href="https://www.instagram.com/imrisse._/" target="_blank" rel="noreferrer">Instagram</a>
              <a className="block text-primary underline-offset-4 hover:underline" href="mailto:clarissjanepetilla23@gmail.com">clarissjanepetilla23@gmail.com</a>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">© {new Date().getFullYear()} <span className='font-semibold text-purple-700'>Clarisse Jane Petilla.</span> All rights reserved.</div>
      </footer>
    </div>
  )
}
  
export default App
