import React from 'react'

import person from "../assets/person.png"

const About = () => {
  return (
    <section id="about" className="mt-20 sm:mt-[150px] pb-20 sm:pb-[150px] border-b-1 border-gray-300">
      <div className="px-8">
        <div className="flex flex-col">
          <h2 className="font-extrabold text-3xl">about me</h2>
          <div className="h-[4px] w-[90px] bg-black mt-2"></div>
        </div>
        <div className="flex flex-col sm:flex-row gap-8 mt-[100px] justify-center items-center">
          <img className="w-80" src={person} alt="" />
          <div>
            <h3 className="text-xl pt-3">Попутников Вячеслав</h3>
            <p className="py-5 text-gray-400">Привет! Ищу вакансию на позицию React-разработчика</p>
            <p className="br text-gray-400">— Увлекаюсь веб-разработкой, активно прокачиваю навыки в React, TypeScript, Redux Toolkit;</p>
            <p className="br text-gray-400">— Слежу за трендами UI/UX, умею разбирать макеты в Figma;</p>
            <p className="br text-gray-400">— В будущем планирую стать тимлидом;</p>
            <p className="br text-gray-400">— Открыт к новым задачам, стараюсь улучшать код с каждой итерацией;</p>
            <p className="br text-gray-400">— Стаж работы 1 год и 1 месяц.</p>
            <div className="flex gap-4 pt-5">
              <a className="hover:text-amber-500 transition-colors duration-200" href="mailto:poputnikovslava@gmail.com">MAIL</a>
              <a className="hover:text-amber-500 transition-colors duration-200" href="https://t.me/krai3y">TELEGRAM</a>
              <a className="hover:text-amber-500 transition-colors duration-200" href="https://github.com/krai3y/">GITHUB</a>
            </div>
          </div>            
        </div>
      </div>
    </section>
  )
}

export default About