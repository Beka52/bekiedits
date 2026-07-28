import { marked } from 'marked'
import { createFileRoute } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export const Route = createFileRoute('/resume')({
  component: Experience,
})

function Experience() {
  const jobs = [...allJobs].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  )
  const education = [...allEducations].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  )

  return (
    <div className="max-w-4xl mx-auto px-5 lg:px-8 py-16 md:py-20">
      <div className="flex flex-col md:flex-row items-start gap-8 mb-16">
        <div className="flex-1">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-4">
            Experience &amp; Training
          </p>
          <h1 className="display text-4xl md:text-6xl mb-6">Behind The Cuts</h1>
          <p className="text-muted-foreground leading-relaxed">
            Every project sharpens the eye a little more. Here's the path so
            far — client work, freelance gigs, and the training that shaped
            the craft.
          </p>
        </div>
        <img
          src="/headshot-on-white.jpg"
          alt="Beki, video editor and cinematographer"
          className="w-40 h-48 md:w-44 md:h-52 rounded-sm object-cover border border-border"
        />
      </div>

      <Separator className="mb-16" />

      <section className="space-y-6 mb-16">
        <h2 className="display text-2xl md:text-3xl">Work Experience</h2>
        <div className="space-y-6">
          {jobs.map((job) => (
            <Card key={job.jobTitle} className="border-border/70">
              <CardHeader>
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{job.jobTitle}</CardTitle>
                    <p className="font-medium text-primary">
                      {job.company} &middot; {job.location}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    {new Date(job.startDate).getFullYear()} -{' '}
                    {job.endDate ? new Date(job.endDate).getFullYear() : 'Present'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-6 leading-relaxed text-muted-foreground">
                  {job.summary}
                </p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {job.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                {job.content && (
                  <div
                    className="mt-6 prose prose-sm prose-invert max-w-none text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: marked(job.content) as string }}
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="display text-2xl md:text-3xl">Training</h2>
        <div className="space-y-6">
          {education.map((edu) => (
            <Card key={edu.school} className="border-border/70">
              <CardHeader>
                <CardTitle className="text-xl">{edu.school}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground mb-4">{edu.summary}</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {edu.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                {edu.content && (
                  <div
                    className="mt-6 prose prose-sm prose-invert max-w-none text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: marked(edu.content) as string }}
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
