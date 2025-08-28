import React from 'react'

const Experience = () => {
  return (
    <section id="experience" className="mt-20 sm:mt-[150px] pb-20 sm:pb-[150px] border-b-1 border-gray-300">
      <div className="px-8">
        <div className="flex flex-col items-end">
          <h2 className="font-extrabold text-3xl">experience</h2>
          <div className="h-[4px] w-[90px] bg-black mt-2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-10 text-center cursor-default gap-3">
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-yellow-300 rounded-xl border hover:border-yellow-300 londrina-shadow-regular transition-all duration-300">JavaScript</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-sky-400 rounded-xl border hover:border-sky-400 londrina-shadow-regular transition-all duration-300">TypeScript</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-violet-200 rounded-xl border hover:border-violet-200 londrina-shadow-regular transition-all duration-300">Vite</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-black hover:text-white rounded-xl border hover:border-black londrina-shadow-regular transition-all duration-300">Next</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-pink-300 rounded-xl border hover:border-pink-300 londrina-shadow-regular transition-all duration-300">Sass</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-violet-500 rounded-xl border hover:border-violet-500 londrina-shadow-regular transition-all duration-300">Bootstrap</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-teal-500 rounded-xl border hover:border-teal-500 londrina-shadow-regular transition-all duration-300">Tailwind</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-cyan-600 rounded-xl border hover:border-cyan-600 londrina-shadow-regular transition-all duration-300">React</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-purple-700 rounded-xl border hover:border-purple-700 londrina-shadow-regular md:col-span-2 transition-all duration-300">Redux Toolkit</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-red-500 rounded-xl border hover:border-red-500 londrina-shadow-regular md:col-span-2 transition-all duration-300">React Router</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-sky-500 rounded-xl border hover:border-sky-500 londrina-shadow-regular transition-all duration-300">Swiper</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-black hover:text-white rounded-xl border hover:border-black londrina-shadow-regular transition-all duration-300">REST API</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-orange-500 rounded-xl border hover:border-orange-500 londrina-shadow-regular transition-all duration-300">Git</p>
            <p className="p-4 xl:p-8 text-4xl sm:text-5xl hover:bg-lime-400 rounded-xl border hover:border-lime-400 londrina-shadow-regular transition-all duration-300">Figma</p>
        </div>
      </div>
    </section>
  )
}

export default Experience