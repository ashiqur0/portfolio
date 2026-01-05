export default function ContactSection() {
  const contactMethods = [
    {
      title: "Email",
      subtitle: "ashiqur@example.com",
      icon: "mail",
      href: "mailto:ashiqur@example.com"
    },
    {
      title: "Phone",
      subtitle: "+880 123 456 789",
      icon: "call",
      href: "tel:+1234567890"
    },
    {
      title: "WhatsApp",
      subtitle: "Chat on WhatsApp",
      icon: "chat",
      href: "https://wa.me/1234567890"
    }
  ]

  return (
    <section className="w-full bg-surface-dark py-16" id="contact">
      <div className="w-full max-w-[960px] mx-auto px-6 lg:px-40">
        <div className="flex flex-col gap-8 items-center text-center">
          <div className="flex flex-col gap-2 items-center">
            <span className="h-1 w-12 bg-primary"></span>
            <h2 className="text-3xl font-bold text-white">Let&apos;s Work Together</h2>
            <p className="text-text-secondary max-w-lg">
              Have a project in mind or want to discuss modern tech solutions? Feel free to reach out through any of the channels below.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-4">
            {contactMethods.map((method, index) => (
              <a 
                key={index}
                className="group flex flex-col items-center gap-4 p-8 rounded-xl bg-background-dark border border-border-dark hover:border-primary hover:-translate-y-1 transition-all duration-300" 
                href={method.href}
              >
                <div className="p-4 rounded-full bg-surface-dark group-hover:bg-primary/20 text-white group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-4xl">{method.icon}</span>
                </div>
                <div className="flex flex-col items-center">
                  <h3 className="text-lg font-bold text-white">{method.title}</h3>
                  <p className="text-sm text-text-secondary">{method.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}