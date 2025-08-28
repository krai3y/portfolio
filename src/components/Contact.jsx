import React from 'react'
import mail from "../assets/mail.svg"
import mail_hover from "../assets/mail_hover.svg"
import telegram from "../assets/telegram.svg"
import telegram_hover from "../assets/telegram_hover.svg"
import github from "../assets/github.svg"
import github_hover from "../assets/github_hover.svg"


const Contact = () => {
  return (
    <section id="contact" className="mt-20 sm:mt-[150px] pb-20 sm:pb-[150px]">
      <div className="px-8">
        <div className="flex flex-col items-center">
          <h2 className="font-extrabold text-3xl">contact me</h2>
          <div className="h-[4px] w-[80px] bg-black mt-2"></div>
        </div>
        <div className="flex justify-center gap-8 mt-8">
          <a href="mailto:poputnikovslava@gmail.com" className="relative w-[64px] h-[64px] group">
            <img src={mail} alt="" className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-100 group-hover:opacity-0"/>
            <img src={mail_hover} alt="" className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-0 group-hover:opacity-100"/>
          </a>
          <a href="https://t.me/krai3y" className="relative w-[64px] h-[64px] group">
            <img src={telegram} alt="" className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-100 group-hover:opacity-0"/>
            <img src={telegram_hover} alt="" className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-0 group-hover:opacity-100"/>
          </a>
          <a href="https://github.com/krai3y/" className="relative w-[64px] h-[64px] group">
            <img src={github} alt="" className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-100 group-hover:opacity-0"/>
            <img src={github_hover} alt="" className="absolute inset-0 w-full h-full transition-opacity duration-200 opacity-0 group-hover:opacity-100"/>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact