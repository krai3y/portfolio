import React from 'react'

import project1 from "../assets/project_1.png"
import project2 from "../assets/project_2.png"
import project3 from "../assets/project_3.png"

const Projects = () => {
  return (
    <section id="projects" className="mt-20 sm:mt-[150px] pb-20 sm:pb-[150px] border-b-1 border-gray-300">
      <div className="px-8">
        <div className="flex flex-col items-end">
          <h2 className="font-extrabold text-3xl">personal projects</h2>
          <div className="h-[4px] w-[90px] bg-black mt-2"></div>
        </div>
        <div className="flex flex-col gap-15 mt-10">
          <article className="flex justify-between flex-col md:flex-row gap-5 md:gap-3">
            <h3 className="font-bold text-2xl md:text-3xl min-md:hidden">«Карманный путеводитель»</h3>
            <div className="flex flex-col gap-5 max-w-[700px] justify-between max-md:order-2">
              <h3 className="font-bold text-2xl md:text-3xl max-md:hidden max-md:order-0">«Карманный путеводитель»</h3>
              <div className="flex flex-col flex-nowrap gap-8 ">
                <p className="text-gray-600">Карманный путеводитель - сайт-путеводитель для туристов, который позволит в одном месте получить информацию о местах культурного наследия города.</p>
                <button className="w-fit flex items-center gap-5 cursor-pointer p-3 rounded-xl border hover:text-amber-500 transition-colors duration-200"
                  onClick={() => window.location.href = "http://route.kraizy-portfolio.ru"}
                >
                  <svg className="fill-current size-5" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_622_4)">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M3.39977 8.94905C1.51977 7.15905 1.75477 4.10705 4.10177 2.63105C5.80977 1.55805 8.10377 1.88105 9.55077 3.25805L10.2218 3.89705C10.4274 4.08925 10.6983 4.19616 10.9798 4.19616C11.2612 4.19616 11.5322 4.08925 11.7378 3.89705C11.837 3.80486 11.9161 3.69321 11.9702 3.56907C12.0243 3.44493 12.0522 3.31097 12.0522 3.17555C12.0522 3.04013 12.0243 2.90617 11.9702 2.78203C11.9161 2.65789 11.837 2.54624 11.7378 2.45405L11.1708 1.91405C8.68077 -0.456951 4.58977 -0.697951 2.02577 1.60005C-0.627232 3.98005 -0.674232 7.95705 1.88377 10.392L2.64177 11.113C2.84738 11.3052 3.11832 11.4122 3.39977 11.4122C3.68122 11.4122 3.95216 11.3052 4.15777 11.113C4.25696 11.0209 4.33608 10.9092 4.39018 10.7851C4.44428 10.6609 4.4722 10.527 4.4722 10.3916C4.4722 10.2561 4.44428 10.1222 4.39018 9.99803C4.33608 9.87389 4.25696 9.76224 4.15777 9.67005L3.39977 8.94905ZM18.9768 9.34605L18.4298 8.82605C18.2242 8.63385 17.9532 8.52694 17.6718 8.52694C17.3903 8.52694 17.1194 8.63385 16.9138 8.82605C16.8147 8.91823 16.7358 9.02982 16.6817 9.15387C16.6277 9.27791 16.5999 9.41176 16.5999 9.54705C16.5999 9.68234 16.6277 9.81619 16.6817 9.94023C16.7358 10.0643 16.8147 10.1759 16.9138 10.268L17.5848 10.908C19.0328 12.285 19.3698 14.469 18.2438 16.095C16.6938 18.33 13.4868 18.5521 11.6078 16.7631L10.8498 16.042C10.6442 15.8501 10.3735 15.7434 10.0923 15.7434C9.81105 15.7434 9.54032 15.8501 9.33477 16.042C9.23558 16.1342 9.15646 16.2459 9.10236 16.37C9.04826 16.4942 9.02034 16.6281 9.02034 16.7635C9.02034 16.899 9.04826 17.0329 9.10236 17.1571C9.15646 17.2812 9.23558 17.3929 9.33477 17.4851L10.0918 18.206C12.6438 20.636 16.8058 20.598 19.3058 18.091C21.7428 15.649 21.4798 11.728 18.9768 9.34605ZM14.6398 15.32L4.91577 6.06205C4.81681 5.96961 4.73792 5.85783 4.68398 5.73362C4.63004 5.60942 4.6022 5.47546 4.6022 5.34005C4.6022 5.20464 4.63004 5.07068 4.68398 4.94647C4.73792 4.82227 4.81681 4.71048 4.91577 4.61805C5.12149 4.42607 5.39239 4.3193 5.67377 4.3193C5.95515 4.3193 6.22605 4.42607 6.43177 4.61805L16.1558 13.876C16.2547 13.9685 16.3336 14.0803 16.3876 14.2045C16.4415 14.3287 16.4693 14.4626 16.4693 14.598C16.4693 14.7335 16.4415 14.8674 16.3876 14.9916C16.3336 15.1158 16.2547 15.2276 16.1558 15.32C15.9498 15.5116 15.679 15.6181 15.3978 15.6181C15.1165 15.6181 14.8457 15.5116 14.6398 15.32Z"/>
                    </g>
                  </svg>
                  <span className="text-extrabold">route.domen.ru</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2 text-center">
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">React</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">React Router</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Typescript</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Bootstrap</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Rest API</p>
              </div>
            </div>
            <img src={project1} className="border rounded-xl w-[500px] max-lg:w-[350px] max-md:order-1 h-full" />
          </article>
          <article className="flex justify-between flex-col md:flex-row gap-5 md:gap-3">
            <h3 className="font-bold text-2xl md:text-3xl min-md:hidden">Прогноз погоды</h3>
            <div className="flex flex-col gap-5 max-w-[700px] justify-between max-md:order-1">
              <h3 className="font-bold text-2xl md:text-3xl max-md:hidden">Прогноз погоды</h3>
              <div className="flex flex-col flex-nowrap gap-8">
                <p className="text-gray-600">Минималистический прогноз погоды с интуитивно понятным функционалом.</p>
                  <button className="w-fit flex items-center gap-5 cursor-pointer p-3 rounded-xl border hover:text-amber-500 transition-colors duration-200"
                    onClick={() => window.location.href = "http://weather.kraizy-portfolio.ru"}
                  >
                    <svg className="fill-current size-5" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_622_4)">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M3.39977 8.94905C1.51977 7.15905 1.75477 4.10705 4.10177 2.63105C5.80977 1.55805 8.10377 1.88105 9.55077 3.25805L10.2218 3.89705C10.4274 4.08925 10.6983 4.19616 10.9798 4.19616C11.2612 4.19616 11.5322 4.08925 11.7378 3.89705C11.837 3.80486 11.9161 3.69321 11.9702 3.56907C12.0243 3.44493 12.0522 3.31097 12.0522 3.17555C12.0522 3.04013 12.0243 2.90617 11.9702 2.78203C11.9161 2.65789 11.837 2.54624 11.7378 2.45405L11.1708 1.91405C8.68077 -0.456951 4.58977 -0.697951 2.02577 1.60005C-0.627232 3.98005 -0.674232 7.95705 1.88377 10.392L2.64177 11.113C2.84738 11.3052 3.11832 11.4122 3.39977 11.4122C3.68122 11.4122 3.95216 11.3052 4.15777 11.113C4.25696 11.0209 4.33608 10.9092 4.39018 10.7851C4.44428 10.6609 4.4722 10.527 4.4722 10.3916C4.4722 10.2561 4.44428 10.1222 4.39018 9.99803C4.33608 9.87389 4.25696 9.76224 4.15777 9.67005L3.39977 8.94905ZM18.9768 9.34605L18.4298 8.82605C18.2242 8.63385 17.9532 8.52694 17.6718 8.52694C17.3903 8.52694 17.1194 8.63385 16.9138 8.82605C16.8147 8.91823 16.7358 9.02982 16.6817 9.15387C16.6277 9.27791 16.5999 9.41176 16.5999 9.54705C16.5999 9.68234 16.6277 9.81619 16.6817 9.94023C16.7358 10.0643 16.8147 10.1759 16.9138 10.268L17.5848 10.908C19.0328 12.285 19.3698 14.469 18.2438 16.095C16.6938 18.33 13.4868 18.5521 11.6078 16.7631L10.8498 16.042C10.6442 15.8501 10.3735 15.7434 10.0923 15.7434C9.81105 15.7434 9.54032 15.8501 9.33477 16.042C9.23558 16.1342 9.15646 16.2459 9.10236 16.37C9.04826 16.4942 9.02034 16.6281 9.02034 16.7635C9.02034 16.899 9.04826 17.0329 9.10236 17.1571C9.15646 17.2812 9.23558 17.3929 9.33477 17.4851L10.0918 18.206C12.6438 20.636 16.8058 20.598 19.3058 18.091C21.7428 15.649 21.4798 11.728 18.9768 9.34605ZM14.6398 15.32L4.91577 6.06205C4.81681 5.96961 4.73792 5.85783 4.68398 5.73362C4.63004 5.60942 4.6022 5.47546 4.6022 5.34005C4.6022 5.20464 4.63004 5.07068 4.68398 4.94647C4.73792 4.82227 4.81681 4.71048 4.91577 4.61805C5.12149 4.42607 5.39239 4.3193 5.67377 4.3193C5.95515 4.3193 6.22605 4.42607 6.43177 4.61805L16.1558 13.876C16.2547 13.9685 16.3336 14.0803 16.3876 14.2045C16.4415 14.3287 16.4693 14.4626 16.4693 14.598C16.4693 14.7335 16.4415 14.8674 16.3876 14.9916C16.3336 15.1158 16.2547 15.2276 16.1558 15.32C15.9498 15.5116 15.679 15.6181 15.3978 15.6181C15.1165 15.6181 14.8457 15.5116 14.6398 15.32Z"/>
                      </g>
                    </svg>
                    <span className="text-extrabold">weather.domen.ru</span>
                  </button>
              </div>
              <div className="flex flex-wrap gap-2 text-center">
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">React</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Vite</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Redux Toolkit</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Javascript</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Tailwind</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Swiper</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Rest API</p>
              </div>
            </div>
            <img src={project2} className="border rounded-xl max-lg:w-[350px] w-[500px] max-md:order-0 h-full" />
          </article>
          <article className="flex justify-between flex-col md:flex-row gap-5 md:gap-3">
            <h3 className="font-bold text-2xl md:text-3xl min-md:hidden">Языковой тест</h3>
            <div className="flex flex-col gap-5 max-w-[700px] justify-between max-md:order-1">
              <h3 className="font-bold text-2xl md:text-3xl max-md:hidden">Языковой тест</h3>
              <div className="flex flex-col flex-nowrap gap-8">
                <p className="text-gray-600">Тест на знание языков. На данный момент доступны Английский и Японский языки. Тест проходит в формате вопроса(слово, на выбранную тему) и перечня ответов. По завершению теста пользователю предлагается ознакомиться с результатами.</p>
                  <button className="w-fit flex items-center gap-5 cursor-pointer p-3 rounded-xl border hover:text-amber-500 transition-colors duration-200"
                    onClick={() => window.location.href = "http://test.kraizy-portfolio.ru"}
                  >
                    <svg className="fill-current size-5" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_622_4)">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M3.39977 8.94905C1.51977 7.15905 1.75477 4.10705 4.10177 2.63105C5.80977 1.55805 8.10377 1.88105 9.55077 3.25805L10.2218 3.89705C10.4274 4.08925 10.6983 4.19616 10.9798 4.19616C11.2612 4.19616 11.5322 4.08925 11.7378 3.89705C11.837 3.80486 11.9161 3.69321 11.9702 3.56907C12.0243 3.44493 12.0522 3.31097 12.0522 3.17555C12.0522 3.04013 12.0243 2.90617 11.9702 2.78203C11.9161 2.65789 11.837 2.54624 11.7378 2.45405L11.1708 1.91405C8.68077 -0.456951 4.58977 -0.697951 2.02577 1.60005C-0.627232 3.98005 -0.674232 7.95705 1.88377 10.392L2.64177 11.113C2.84738 11.3052 3.11832 11.4122 3.39977 11.4122C3.68122 11.4122 3.95216 11.3052 4.15777 11.113C4.25696 11.0209 4.33608 10.9092 4.39018 10.7851C4.44428 10.6609 4.4722 10.527 4.4722 10.3916C4.4722 10.2561 4.44428 10.1222 4.39018 9.99803C4.33608 9.87389 4.25696 9.76224 4.15777 9.67005L3.39977 8.94905ZM18.9768 9.34605L18.4298 8.82605C18.2242 8.63385 17.9532 8.52694 17.6718 8.52694C17.3903 8.52694 17.1194 8.63385 16.9138 8.82605C16.8147 8.91823 16.7358 9.02982 16.6817 9.15387C16.6277 9.27791 16.5999 9.41176 16.5999 9.54705C16.5999 9.68234 16.6277 9.81619 16.6817 9.94023C16.7358 10.0643 16.8147 10.1759 16.9138 10.268L17.5848 10.908C19.0328 12.285 19.3698 14.469 18.2438 16.095C16.6938 18.33 13.4868 18.5521 11.6078 16.7631L10.8498 16.042C10.6442 15.8501 10.3735 15.7434 10.0923 15.7434C9.81105 15.7434 9.54032 15.8501 9.33477 16.042C9.23558 16.1342 9.15646 16.2459 9.10236 16.37C9.04826 16.4942 9.02034 16.6281 9.02034 16.7635C9.02034 16.899 9.04826 17.0329 9.10236 17.1571C9.15646 17.2812 9.23558 17.3929 9.33477 17.4851L10.0918 18.206C12.6438 20.636 16.8058 20.598 19.3058 18.091C21.7428 15.649 21.4798 11.728 18.9768 9.34605ZM14.6398 15.32L4.91577 6.06205C4.81681 5.96961 4.73792 5.85783 4.68398 5.73362C4.63004 5.60942 4.6022 5.47546 4.6022 5.34005C4.6022 5.20464 4.63004 5.07068 4.68398 4.94647C4.73792 4.82227 4.81681 4.71048 4.91577 4.61805C5.12149 4.42607 5.39239 4.3193 5.67377 4.3193C5.95515 4.3193 6.22605 4.42607 6.43177 4.61805L16.1558 13.876C16.2547 13.9685 16.3336 14.0803 16.3876 14.2045C16.4415 14.3287 16.4693 14.4626 16.4693 14.598C16.4693 14.7335 16.4415 14.8674 16.3876 14.9916C16.3336 15.1158 16.2547 15.2276 16.1558 15.32C15.9498 15.5116 15.679 15.6181 15.3978 15.6181C15.1165 15.6181 14.8457 15.5116 14.6398 15.32Z"/>
                      </g>
                    </svg>
                    <span className="text-extrabold">test.domen.ru</span>
                  </button>
              </div>
              <div className="flex flex-wrap gap-2 text-center">
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">React</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Vite</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Redux Toolkit</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Javascript</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Tailwind</p>
                <p className="md:w-40 max-md:px-1 py-3 border text-md md:text-lg rounded-xl">Swiper</p>
              </div>
            </div>
            <img src={project3} className="border rounded-xl max-lg:w-[350px] w-[500px] max-md:order-0 h-full" />
          </article>
        </div>
      </div>
    </section>
  )
}

export default Projects;