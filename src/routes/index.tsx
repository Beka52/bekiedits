import { createFileRoute, Link } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Film, Camera, Aperture, ArrowRight, Mail, Phone, Send } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const ROLES = [
  {
    icon: Film,
    title: 'Video Editing',
    copy: 'Weddings, music videos, and brand promos cut with pacing that keeps every second earning its place.',
  },
  {
    icon: Aperture,
    title: 'Photo Editing',
    copy: 'Portraits, product shots, and event galleries retouched with a light, natural hand — never over-processed.',
  },
  {
    icon: Camera,
    title: 'Cinematography',
    copy: 'On-set camera work and lighting for documentaries, performances, and short films.',
  },
]

function Home() {
  const featured = [...allProjects]
    .sort((a, b) => Number(b.year) - Number(a.year))
    .slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(115deg, transparent 0px, transparent 68px, oklch(0.74 0.13 70) 68px, oklch(0.74 0.13 70) 70px)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <p className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-primary mb-5 animate-[fadeIn_0.6s_ease-out]">
            Freelance Visual Storyteller
          </p>
          <h1 className="display text-[3.2rem] leading-[0.95] md:text-[6.5rem] md:leading-[0.9] max-w-4xl">
            BEKI
            <br />
            <span className="text-primary">EDITS</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Video editor, photo editor, and cinematographer turning raw
            footage and stills into stories worth watching twice.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-sm font-semibold text-sm tracking-wide uppercase hover:bg-primary/90 transition-colors"
            >
              View the Work
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-sm font-semibold text-sm tracking-wide uppercase hover:border-primary hover:text-primary transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 py-20 md:py-24">
        <h2 className="display text-3xl md:text-4xl mb-2">What I Do</h2>
        <div className="w-16 h-1 bg-primary mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {ROLES.map(({ icon: Icon, title, copy }, i) => (
            <div
              key={title}
              className={`bg-background p-8 flex flex-col gap-4 ${i === 1 ? 'md:translate-y-6' : ''}`}
            >
              <Icon className="text-primary" size={28} />
              <h3 className="text-xl font-bold tracking-wide">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section className="max-w-6xl mx-auto px-5 lg:px-8 py-20 md:py-24 border-t border-border/60">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <h2 className="display text-3xl md:text-4xl mb-2">Recent Work</h2>
            <div className="w-16 h-1 bg-primary" />
          </div>
          <Link
            to="/projects"
            className="text-sm font-semibold tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
          >
            Full Portfolio <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project) => (
            <Link
              key={project._meta.path}
              to="/projects"
              className="group block border border-border/70 rounded-sm p-6 hover:border-primary/60 transition-colors"
            >
              <Badge variant="outline" className="mb-4 border-primary/40 text-primary">
                {project.role}
              </Badge>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>
              <p className="text-xs text-muted-foreground/70 mt-4 tracking-wide">
                {project.year}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact strip */}
      <section className="border-t border-border/60 bg-card/40">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="display text-3xl md:text-4xl mb-2">
              Have a project in mind?
            </h2>
            <p className="text-muted-foreground">
              Reach out directly or send a message through the contact page.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <a
              href="tel:0952899688"
              className="inline-flex items-center gap-3 hover:text-primary transition-colors"
            >
              <Phone size={16} className="text-primary" /> 0952 899 688
            </a>
            <a
              href="mailto:Bekaemana12@gmail.com"
              className="inline-flex items-center gap-3 hover:text-primary transition-colors"
            >
              <Mail size={16} className="text-primary" /> Bekaemana12@gmail.com
            </a>
            <a
              href="https://t.me/Beki_E"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 hover:text-primary transition-colors"
            >
              <Send size={16} className="text-primary" /> @Beki_E
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
