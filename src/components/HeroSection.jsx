export default function HeroSection() {
  return (
    <section className="w-full max-w-[1280px] px-6 lg:px-40 py-12 lg:py-24" id="home">
      <div className="@container">
        <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Text Content */}
          <div className="flex flex-col gap-6 lg:w-1/2">
            <div className="flex flex-col gap-4 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-dark bg-surface-dark px-3 py-1">
                <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs font-medium text-white">Available for new projects</span>
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] lg:text-6xl text-slate-900 dark:text-white">
                Md Ashiqur Rahman
              </h1>
              <h2 className="text-lg font-normal leading-relaxed text-slate-600 dark:text-text-secondary">
                Full Stack Developer specializing in building scalable, user-centric web applications with modern technologies like React, Node.js, and Python.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button className="flex h-12 min-w-[140px] cursor-pointer items-center justify-center rounded-lg bg-primary hover:bg-blue-600 px-6 text-white text-base font-bold transition-transform hover:scale-105">
                Download Resume
              </button>
              <button className="flex h-12 min-w-[140px] cursor-pointer items-center justify-center rounded-lg border border-border-dark bg-surface-dark hover:bg-border-dark px-6 text-white text-base font-bold transition-colors">
                Contact Me
              </button>
            </div>
            {/* Social Icons Inline */}
            <div className="flex items-center gap-4 mt-4">
              <a className="group flex items-center justify-center rounded-full bg-surface-dark p-3 transition-colors hover:bg-primary/20" href="#">
                <span className="material-symbols-outlined text-white group-hover:text-primary" style={{fontSize: '20px'}}>public</span>
              </a>
              <a className="group flex items-center justify-center rounded-full bg-surface-dark p-3 transition-colors hover:bg-primary/20" href="#">
                <span className="material-symbols-outlined text-white group-hover:text-primary" style={{fontSize: '20px'}}>code</span>
              </a>
              <a className="group flex items-center justify-center rounded-full bg-surface-dark p-3 transition-colors hover:bg-primary/20" href="#">
                <span className="material-symbols-outlined text-white group-hover:text-primary" style={{fontSize: '20px'}}>alternate_email</span>
              </a>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="flex justify-center lg:w-1/2 lg:justify-end">
            <div className="relative size-64 lg:size-96 rounded-full overflow-hidden border-4 border-surface-dark shadow-2xl shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10"></div>
              <div 
                className="w-full h-full bg-center bg-cover" 
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCCLUCnq3H-yvbws_GZQAk06uhNgeeU1ZhZU7FhT8wTlFOS41BA3sO5rPwmbccw4WheyyWu-I0m_4yGDJ7Xe4qz0dUB8gLhwnFuRwv__owvmZp1w9OC1lMy3JvKw3am6xBvdnSTOCaxv1fBtt5oaQ0b3-UnrnlqnOjf4nPde7Y4FXWHmVOfa0_k-G3Yxyw6cIrHJvzGUC94eC6EF8aopmOWT7t_0QmDCY23Zll5JpOZdgV34ZgZjKwcQCkskQjmknRtC6u_NxM-U-iI")'
                }}
              >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}