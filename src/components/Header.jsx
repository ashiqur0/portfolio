export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-border-dark bg-background-light/90 dark:bg-[#111418]/90 backdrop-blur-md px-6 py-4 lg:px-40">
      <div className="flex items-center gap-4 text-slate-900 dark:text-white">
        <div className="size-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
          <span className="material-symbols-outlined">code</span>
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Ashiqur</h2>
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden lg:flex flex-1 justify-end gap-8 items-center">
        <nav className="flex items-center gap-9">
          <a className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="#home">Home</a>
          <a className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="#about">About</a>
          <a className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="#skills">Skills</a>
          <a className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="#experience">Experience</a>
          <a className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="#contact">Contact</a>
        </nav>
        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-blue-600 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em]">
          <span className="truncate">Download Resume</span>
        </button>
      </div>
      
      {/* Mobile Menu Icon */}
      <div className="lg:hidden">
        <button className="text-slate-900 dark:text-white">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  )
}