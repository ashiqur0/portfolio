export default function Footer() {
  const socialLinks = [
    { name: "LinkedIn", href: "#" },
    { name: "GitHub", href: "#" },
    { name: "Twitter", href: "#" }
  ]

  return (
    <footer className="w-full border-t border-solid border-border-dark bg-background-dark px-10 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-[960px] mx-auto">
        <div className="flex items-center gap-4 text-white">
          <div className="size-6 flex items-center justify-center rounded bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-sm">code</span>
          </div>
          <h2 className="text-base font-bold">MAR</h2>
        </div>
        <p className="text-sm text-text-secondary text-center md:text-right">
          © 2023 Md Ashiqur Rahman. All rights reserved.
        </p>
        <div className="flex gap-6">
          {socialLinks.map((link, index) => (
            <a 
              key={index}
              className="text-text-secondary hover:text-white transition-colors" 
              href={link.href}
            >
              <span className="text-sm font-medium">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}