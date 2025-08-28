import React from 'react'

const Home = () => {
  return (
    <section id="#home" className="mt-20 sm:mt-[150px] border-b-1 border-gray-300 pb-20">
      <div className="flex flex-col md:flex-row md:justify-between items-stretch max-md:gap-4 px-2 sm:px-8">
        <nav className="flex sm:gap-2 vertical-rl max-sm:text-sm max-md:justify-center">
          <a href={'#home'} className="p-1 sm:p-2 hover:text-amber-500 transition-colors duration-300">home</a>
          <a href={'#projects'} className="p-1 sm:p-2 hover:text-amber-500 transition-colors duration-300">projects</a>
          <a href={`#about`} className="p-1 sm:p-2 hover:text-amber-500 transition-colors duration-300">about me</a>
          <a href={`#experience`} className="p-1 sm:p-2 hover:text-amber-500 transition-colors duration-300">experience</a>
          <a href={`#contact`} className="p-1 sm:p-2 hover:text-amber-500 transition-colors duration-300">contact</a>
        </nav>
        <h1 className="dotgothic16-regular text-center text-2xl sm:text-3xl md:text-4xl">
          front-end.react(developer)_
        </h1>
        <p className="flex justify-center md:justify-end font-bold vertical-rl pe-2">dark mode.</p>
      </div>
    </section>
  )
}

export default Home