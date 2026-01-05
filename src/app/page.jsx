'use client'

import { useEffect } from 'react'
import Image from 'next/image'

export default function Home() {
  useEffect(() => {
    // Set initial dark mode based on system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark')
  }

  return (
    <>
      {/* Header */}
      <header className="fixed w-full top-0 z-50 backdrop-blur-md bg-background-light/80 dark:bg-background-dark/80 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-display font-bold text-xl md:text-2xl tracking-tight dark:text-white text-gray-900">
                Md Ashiqur Rahman
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a className="text-sm font-medium hover:text-primary transition-colors duration-200" href="#home">Home</a>
              <a className="text-sm font-medium hover:text-primary transition-colors duration-200" href="#about">About</a>
              <a className="text-sm font-medium hover:text-primary transition-colors duration-200" href="#skills">Skills</a>
              <a className="text-sm font-medium hover:text-primary transition-colors duration-200" href="#projects">Projects</a>
              <a className="text-sm font-medium hover:text-primary transition-colors duration-200" href="#contacts">Contacts</a>
            </nav>
            <div className="md:hidden flex items-center">
              <button className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none">
                <span className="material-icons">menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden" id="home">
          <div className="absolute top-0 right-0 w-1/2 h-full hero-glow pointer-events-none opacity-50 dark:opacity-30"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-4xl md:text-6xl font-display font-bold">
                Hello<span className="text-primary">.</span>
              </h2>
              <div className="flex items-center space-x-4">
                <div className="h-0.5 w-12 bg-primary"></div>
                <p className="text-xl md:text-2xl font-light text-gray-600 dark:text-gray-400">I&apos;m Jensen</p>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight">
                Software <br/>
                <span className="text-white dark:text-white text-gray-900">Developer</span>
              </h1>
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <a className="bg-primary hover:bg-opacity-90 text-white font-semibold py-3 px-8 rounded shadow-glow transform hover:-translate-y-0.5 transition-all duration-200 text-center" href="#contacts">
                  Got a project?
                </a>
                <a className="bg-transparent border border-gray-400 dark:border-gray-600 hover:border-primary hover:text-primary text-gray-900 dark:text-white font-semibold py-3 px-8 rounded transition-all duration-200 text-center" href="#">
                  My resume
                </a>
              </div>
            </div>
            <div className="relative order-1 lg:order-2 flex justify-center items-center">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 opacity-50 hidden lg:block">
                <svg className="stroke-gray-600 dark:stroke-gray-500" fill="none" height="60" viewBox="0 0 40 60" width="40">
                  <path d="M35 5 L5 30 L35 55" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <div className="absolute right-0 bottom-0 translate-y-12 translate-x-4 opacity-50 hidden lg:block">
                <svg className="stroke-gray-600 dark:stroke-gray-500" fill="none" height="40" viewBox="0 0 60 40" width="60">
                  <path d="M5 5 L30 35 L55 5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <div className="relative w-80 h-80 md:w-[500px] md:h-[500px]">
                <div className="absolute inset-0 rounded-full border-[10px] md:border-[16px] border-primary opacity-20 transform scale-90"></div>
                <div className="absolute inset-0 rounded-full border-t-[10px] md:border-t-[16px] border-l-[10px] md:border-l-[16px] border-primary transform -rotate-45 scale-90"></div>
                <div className="absolute inset-4 md:inset-8 rounded-full overflow-hidden bg-gray-200 dark:bg-surface-dark border-4 border-surface-light dark:border-surface-dark shadow-2xl">
                  <Image 
                    alt="Md Ashiqur Rahman Portrait" 
                    className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700 ease-in-out" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwabpto7eFhFko1VDOdX9b3u6Ca8llzqkno5cVkcm7dkSRKTRC0lv6jp-AYGQqlGue-z-dUYWCne3zDYIY460zqnKvYuUxhwANG6TO_1pOmW8h8XSlbYhp-UVYPJbukvjSYws50s0ZFxYBB81XBO16ZXe4IPLbGjEaCEapbZPu4FTXsXyZZHpgAaZDP8ZtZl12_BFxg-GhtIGVQoNuGhzJ5oTZt7zqyjgITZKIwzA7UDswBlLc1yWA9U8f6WjWKIU6XBUC9Hcez9Mu"
                    width={500}
                    height={500}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 w-full bg-surface-light dark:bg-surface-dark/50 border-t border-gray-200 dark:border-gray-800 py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-8 text-gray-500 dark:text-gray-400 font-semibold text-sm md:text-base uppercase tracking-wider">
                <span className="hover:text-primary cursor-default transition-colors">HTML5</span>
                <span className="hover:text-primary cursor-default transition-colors">CSS</span>
                <span className="hover:text-primary cursor-default transition-colors">Javascript</span>
                <span className="hover:text-primary cursor-default transition-colors">Node.js</span>
                <span className="hover:text-primary cursor-default transition-colors">React</span>
                <span className="hover:text-primary cursor-default transition-colors">Git</span>
                <span className="hover:text-primary cursor-default transition-colors">Github</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-24 bg-white dark:bg-surface-dark relative" id="skills">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">My Expertise</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white">Skills & Tech Stack</h3>
              <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                A comprehensive look at the technologies I use to build scalable and robust web applications.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="group bg-background-light dark:bg-background-dark p-6 rounded-2xl hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                  <span className="material-icons text-3xl">laptop_mac</span>
                </div>
                <h4 className="text-xl font-bold mb-4 dark:text-white text-gray-900">Frontend</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>React
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Next.js
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>HTML5
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>CSS3
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>Tailwind CSS
                  </li>
                </ul>
              </div>
              <div className="group bg-background-light dark:bg-background-dark p-6 rounded-2xl hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
                  <span className="material-icons text-3xl">dns</span>
                </div>
                <h4 className="text-xl font-bold mb-4 dark:text-white text-gray-900">Backend</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>Node.js
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>Express.js
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>REST APIs
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>GraphQL
                  </li>
                </ul>
              </div>
              <div className="group bg-background-light dark:bg-background-dark p-6 rounded-2xl hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
                  <span className="material-icons text-3xl">storage</span>
                </div>
                <h4 className="text-xl font-bold mb-4 dark:text-white text-gray-900">Database</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>MongoDB
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>PostgreSQL
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>Redis
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>Firebase
                  </li>
                </ul>
              </div>
              <div className="group bg-background-light dark:bg-background-dark p-6 rounded-2xl hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-transparent hover:border-primary/20">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400">
                  <span className="material-icons text-3xl">build_circle</span>
                </div>
                <h4 className="text-xl font-bold mb-4 dark:text-white text-gray-900">Tools</h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Git & GitHub
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Docker
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>VS Code
                  </li>
                  <li className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Postman
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-24 bg-background-light dark:bg-background-dark" id="projects">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">Portfolio</h2>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-white">Recent Projects</h3>
              </div>
              <a className="hidden md:flex items-center text-primary font-medium hover:text-opacity-80 transition-colors" href="#">
                View all projects <span className="material-icons ml-1 text-sm">arrow_forward</span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                  <Image 
                    alt="Dashboard Project" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFnYni0-ombOhBCErys1i_whKT0ksOmTV5ivxUoYnRqyHqRu6gnXYLSUmk-lShm6Ve_eHCzUM7WCf08MuHbNkqpO4KoV46NqdGt_izTDcpo1p--b19lG2YrJKnaN1zmKlExzfBfum4bRZva5XgSV0PAYKtY7GAtTbSQQuOgw1qae2XrjlJvzTEIczGv2bmf5acyMlZA0Z75WotQwWAWGGcdivTGuwtzeDfYg7dmAd2iVLoJ5RunNj0ekLHdhnIQykAFhQtdij3z4LZ"
                    width={400}
                    height={200}
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Analytics Dashboard</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">A high-performance analytics dashboard built with React and D3.js for visualizing real-time data.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">React</span>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">Tailwind</span>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">D3.js</span>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                  <Image 
                    alt="E-commerce Project" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1nHxbbYSCz9uUpeZXAgdSyzRroBIvZi9y6x0eRjDhxr2NpJHa3xsjxibFZ_Yx_moDTRLlv9OvEHoQORjL2Ou-Qb1Bv8clUEVH-h-yWNutiye5F0RC4mgxj0hfXpOnx1P3oaNXET-ss2VfGPEjllP3c9gvbiDB_Xtr8cXDE-yF22WglKeOEfKsDVAqZTn1nN0u5xWye1NVR6BjJn8ocNZoyb997A_DyrpTYbLcg4Yh-345dQAfr4FnuAyDnguXKmCI4HFYiXj-ER2C"
                    width={400}
                    height={200}
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">E-Commerce API</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Robust REST API for a multi-vendor marketplace featuring secure payments and inventory management.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">Node.js</span>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">Express</span>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">MongoDB</span>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                  <Image 
                    alt="Mobile App Project" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFq2VQdVmCOnSIzTYk_qf5CzjcaaWTWBBe-YMQq6S83voBAagLh1_YUJqVpwODyQ0qn_YDOfEduCy3HV9Lqss0vuZWQwq_5N8M3VZyfrKsWAKz0JMLQ3meKoJMTN0ert2UduzzzpA40zL8wDs797dgoleRGONourM4ru2kiUox3CSlm4shoVbma7U2-DuFMfH9Smvib2zGbC8kWIRy4bjMItW1XLZSxZ1Uslf2aGvokJd04NUL5vWJHBG2jmR-jwCFR6J5fMfraodS"
                    width={400}
                    height={200}
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Social Connect App</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Cross-platform mobile application for community engagement and event planning.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">React Native</span>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">Firebase</span>
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-xs font-medium rounded-full text-gray-600 dark:text-gray-300">Redux</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center md:hidden">
              <a className="inline-flex items-center text-primary font-medium hover:text-opacity-80 transition-colors" href="#">
                View all projects <span className="material-icons ml-1 text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <span className="font-display font-bold text-2xl tracking-tight dark:text-white text-gray-900 block mb-4">
                Md Ashiqur Rahman
              </span>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
                Building digital products, brands, and experiences. Let&apos;s create something amazing together.
              </p>
              <div className="flex space-x-4">
                <a className="text-gray-400 hover:text-primary transition-colors" href="#"><i className="material-icons">email</i></a>
                <a className="text-gray-400 hover:text-primary transition-colors" href="#"><i className="material-icons">link</i></a>
                <a className="text-gray-400 hover:text-primary transition-colors" href="#"><i className="material-icons">code</i></a>
              </div>
            </div>
            <div>
              <h5 className="text-gray-900 dark:text-white font-bold mb-4">Links</h5>
              <ul className="space-y-2">
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#home">Home</a></li>
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#about">About</a></li>
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#projects">Projects</a></li>
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#contacts">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-gray-900 dark:text-white font-bold mb-4">Services</h5>
              <ul className="space-y-2">
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#">Web Development</a></li>
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#">App Design</a></li>
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#">Cloud Solutions</a></li>
                <li><a className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" href="#">Consulting</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              © 2023 Md Ashiqur Rahman. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <button 
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                onClick={toggleDarkMode}
              >
                <span className="material-icons text-sm">brightness_4</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}