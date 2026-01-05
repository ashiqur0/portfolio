import './globals.css'

export const metadata = {
  title: 'Md Ashiqur Rahman - Software Developer Portfolio',
  description: 'Software Developer Portfolio showcasing modern web applications and technical expertise',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans transition-colors duration-300 antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  )
}