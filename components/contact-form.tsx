"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface FormData {
  name: string
  email: string
  message: string
}

interface FormState {
  loading: boolean
  success: boolean
  error: string | null
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  })

  const [state, setState] = useState<FormState>({
    loading: false,
    success: false,
    error: null,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState({ loading: true, success: false, error: null })

    if (!formData.name || !formData.email || !formData.message) {
      setState({ loading: false, success: false, error: "All fields are required" })
      return
    }

    if (!formData.email.includes("@")) {
      setState({ loading: false, success: false, error: "Invalid email address" })
      return
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      setState({ loading: false, success: true, error: null })
      setFormData({ name: "", email: "", message: "" })

      setTimeout(() => {
        setState({ loading: false, success: false, error: null })
      }, 3000)
    } catch (error) {
      setState({
        loading: false,
        success: false,
        error: error instanceof Error ? error.message : "Something went wrong",
      })
    }
  }

  return (
    <section className="py-16 px-4 md:px-8 bg-secondary">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Get in Touch</h2>
          <p className="text-lg text-muted-foreground">We'd love to hear from you. Send us a message!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              disabled={state.loading}
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              disabled={state.loading}
            />
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message here..."
              rows={5}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground resize-none"
              disabled={state.loading}
            />
          </div>

          {/* Error Message */}
          {state.error && (
            <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
              {state.error}
            </div>
          )}

          {/* Success Message */}
          {state.success && (
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-700 dark:text-green-400 text-sm">
              Thank you! Your message has been sent successfully.
            </div>
          )}

          {/* Submit Button */}
          <Button type="submit" disabled={state.loading} className="w-full" size="lg">
            {state.loading ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  )
}