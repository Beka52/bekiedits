import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { allProjects } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const Route = createFileRoute('/projects')({
  component: Portfolio,
})

const FILTERS = ['All', 'Video Editing', 'Photo Editing', 'Cinematography'] as const

function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')

  const projects = [...allProjects]
    .sort((a, b) => Number(b.year) - Number(a.year))
    .filter((p) => filter === 'All' || p.role === filter)

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-8 py-16 md:py-20">
      <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-4">
        Selected Work
      </p>
      <h1 className="display text-4xl md:text-6xl mb-3">Portfolio</h1>
      <p className="text-muted-foreground max-w-xl mb-10 leading-relaxed">
        A look at recent video, photo, and camera work across weddings,
        music, brands, and short documentary projects.
      </p>

      <div className="flex flex-wrap gap-2 mb-12">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs font-semibold tracking-[0.15em] uppercase px-4 py-2 rounded-sm border transition-colors ${
              filter === f
                ? 'bg-primary text-primary-foreground border-primary'
                : 'border-border text-muted-foreground hover:border-primary hover:text-primary'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {projects.length === 0 ? (
        <div className="border border-dashed border-border rounded-sm p-16 text-center text-muted-foreground">
          No projects in this category yet — check back soon.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project._meta.path} className="flex flex-col border-border/70">
              <CardHeader>
                <Badge variant="outline" className="w-fit mb-2 border-primary/40 text-primary">
                  {project.role}
                </Badge>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-foreground mb-4 flex-1 leading-relaxed">
                  {project.description}
                </p>
                {project.content && (
                  <p className="text-sm text-muted-foreground/80 mb-4 leading-relaxed">
                    {project.content}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground/70 tracking-wide pt-2 border-t border-border/60">
                  <span>{project.client}</span>
                  <span>{project.year}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
