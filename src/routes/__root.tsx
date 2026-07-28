import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Menu, X, Clapperboard } from 'lucide-react'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Beki Edits — Video Editor, Photo Editor & Cinematographer' },
      {
        name: 'description',
        content:
          'Beki Edits — freelance video editing, photo editing, and cinematography. Wedding films, music videos, brand promos, and portraits.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Portfolio' },
  { to: '/resume', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
] as const

function RootDocument({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="grain bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-5 lg:px-8 flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 group"
              onClick={() => setOpen(false)}
            >
              <Clapperboard
                size={22}
                className="text-primary transition-transform duration-300 group-hover:-rotate-12"
              />
              <span className="display text-2xl leading-none tracking-wide">
                BEKI <span className="text-primary">EDITS</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  activeOptions={{ exact: true }}
                  className="text-sm font-semibold tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors [&.active]:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              aria-label="Toggle navigation"
              className="md:hidden text-foreground"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {open && (
            <nav className="md:hidden border-t border-border/60 bg-background px-5 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="text-sm font-semibold tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors [&.active]:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </header>

        {children}

        <footer className="border-t border-border/60 mt-24">
          <div className="max-w-6xl mx-auto px-5 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="display text-xl tracking-wide">
              BEKI <span className="text-primary">EDITS</span>
            </span>
            <p className="text-sm text-muted-foreground text-center md:text-right">
              Video Editing &middot; Photo Editing &middot; Cinematography
              <br className="md:hidden" />
              <span className="hidden md:inline"> &middot; </span>
              Based in Ethiopia, available worldwide
            </p>
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
