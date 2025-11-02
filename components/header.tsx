"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold text-primary">
            Nest
          </Link>
          <nav className="hidden md:flex gap-6 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition">
              Features
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition">
              About
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition">
              Contact
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Sign In
          </Button>
          <Button size="sm">Get Started</Button>
        </div>
      </div>
    </header>
  )
}
