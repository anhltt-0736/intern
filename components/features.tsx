export default function Features() {
  const features = [
    {
      title: "Fast Performance",
      description: "Lightning-fast loading times and optimized performance for your applications.",
      icon: "⚡",
    },
    {
      title: "Secure",
      description: "Enterprise-grade security with encryption and regular security audits.",
      icon: "🔒",
    },
    {
      title: "Scalable",
      description: "Automatically scale your infrastructure to handle millions of requests.",
      icon: "📈",
    },
    {
      title: "Easy Integration",
      description: "Seamless integration with popular tools and services you already use.",
      icon: "🔗",
    },
    {
      title: "Developer Friendly",
      description: "Comprehensive documentation and API for smooth development experience.",
      icon: "👨‍💻",
    },
    {
      title: "24/7 Support",
      description: "Round-the-clock customer support team ready to help you anytime.",
      icon: "💬",
    },
  ]

  return (
    <section className="min-h-screen bg-card border-t border-border flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">Why choose us?</h2>
          <p className="text-lg text-muted-foreground">Everything you need to build and deploy modern applications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-lg border border-border bg-background hover:shadow-lg transition duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
