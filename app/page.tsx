import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2 } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-lg font-semibold tracking-tight">
          PingMonk
        </h1>

        <ThemeToggle />
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <Badge className="mb-6">Open Source • Developer Friendly</Badge>

        <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Calm Uptime Monitoring <br />
          for Builders
        </h2>

        <p className="mt-6 text-lg text-muted-foreground">
          PingMonk helps you detect outages fast, notify instantly, and
          communicate transparently — without complexity or aggressive pricing.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button size="lg">Get Started</Button>
          <Button size="lg" variant="outline">
            View Status Demo
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            title="Fast Incident Detection"
            description="Multi-region checks with retry logic. Detect failures in under 60 seconds."
          />

          <FeatureCard
            title="Instant Notifications"
            description="Email, Telegram, Webhooks and more — with deduplication and escalation."
          />

          <FeatureCard
            title="Beautiful Status Pages"
            description="Public, SEO-friendly status pages with uptime history and incident timeline."
          />
        </div>
      </section>

      {/* Principles Section */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold">
            Built on Reliability Principles
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <Principle text="Simple over powerful" />
            <Principle text="Defaults over configuration" />
            <Principle text="Transparency over marketing" />
            <Principle text="Reliability over features" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} PingMonk — Open Source Monitoring
      </footer>
    </main>
  )
}

function FeatureCard({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <Card className="p-6 transition-all hover:shadow-md">
      <CardContent className="space-y-4 p-0">
        <CheckCircle2 className="h-6 w-6 text-primary" />
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

function Principle({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 text-left">
      <CheckCircle2 className="h-5 w-5 text-primary" />
      <span>{text}</span>
    </div>
  )
}