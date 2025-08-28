import React from 'react'

const Header = () => {
  return (
    <header>
        <div className="h-[4px] bg-black"></div>
        <div className="flex justify-between px-8 mt-2">
            <p className='font-extrabold text-3xl'>kraizy.</p>
            <p className="font-extrabold text-3xl">portfolio</p>
        </div>
    </header>
  )
}

export default Header