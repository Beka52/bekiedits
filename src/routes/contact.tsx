import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send, Phone, MessageCircle } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="max-w-5xl mx-auto px-5 lg:px-8 py-16 md:py-20">
      <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-4">
        Let's Work Together
      </p>
      <h1 className="display text-4xl md:text-6xl mb-4">Contact</h1>
      <p className="text-muted-foreground max-w-xl mb-12 leading-relaxed">
        Have a wedding, music video, brand shoot, or short film in mind?
        Send a message or reach out directly below.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-12">
        <div className="space-y-6">
          <a
            href="tel:0952899688"
            className="flex items-center gap-4 border border-border/70 rounded-sm p-5 hover:border-primary/60 transition-colors group"
          >
            <Phone size={20} className="text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">
                Phone
              </p>
              <p className="font-semibold group-hover:text-primary transition-colors">
                0952 899 688
              </p>
            </div>
          </a>

          <a
            href="mailto:Bekaemana12@gmail.com"
            className="flex items-center gap-4 border border-border/70 rounded-sm p-5 hover:border-primary/60 transition-colors group"
          >
            <Mail size={20} className="text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">
                Email
              </p>
              <p className="font-semibold group-hover:text-primary transition-colors break-all">
                Bekaemana12@gmail.com
              </p>
            </div>
          </a>

          <a
            href="https://t.me/Beki_E"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border border-border/70 rounded-sm p-5 hover:border-primary/60 transition-colors group"
          >
            <MessageCircle size={20} className="text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">
                Telegram
              </p>
              <p className="font-semibold group-hover:text-primary transition-colors">
                @Beki_E
              </p>
            </div>
          </a>
        </div>

        <div>
          {submitted ? (
            <div className="border border-primary/40 rounded-sm p-10 text-center h-full flex flex-col items-center justify-center">
              <div className="w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Message Sent</h2>
              <p className="text-muted-foreground mb-6">
                Thanks for reaching out — expect a reply within a day or two.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2 border border-border rounded-sm hover:border-primary hover:text-primary transition-colors font-medium"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={(e) => {
                e.preventDefault()
                const form = e.currentTarget
                const formData = new FormData(form)
                fetch('/contact.html', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                  body: new URLSearchParams(
                    formData as unknown as Record<string, string>,
                  ).toString(),
                }).then(() => setSubmitted(true))
              }}
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  Don't fill this out: <input name="bot-field" />
                </label>
              </p>

              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-2.5 bg-card border border-border rounded-sm focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-2.5 bg-card border border-border rounded-sm focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-2.5 bg-card border border-border rounded-sm focus:ring-2 focus:ring-primary/40 focus:border-primary outline-none transition-colors resize-none"
                  placeholder="Tell me about the shoot, timeline, and budget..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-semibold text-sm tracking-wide uppercase"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
