import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
            Build amazing applications with ease
          </h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            A modern platform to create, deploy, and scale your web applications. Start building today with our simple
            and powerful tools.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Button size="lg" className="gap-2">
            Get Started <ArrowRight className="w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>

        <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-lg border border-border bg-card">
            <div className="text-3xl font-bold text-primary mb-2">10K+</div>
            <p className="text-muted-foreground">Active Users</p>
          </div>
          <div className="p-6 rounded-lg border border-border bg-card">
            <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
            <p className="text-muted-foreground">Uptime Guarantee</p>
          </div>
          <div className="p-6 rounded-lg border border-border bg-card">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <p className="text-muted-foreground">Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}
