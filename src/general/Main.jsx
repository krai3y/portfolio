import React from 'react'
import Home from '../components/Home'
import Projects from '../components/Projects'
import About from '../components/About'
import Contact from '../components/Contact'
import Experience from '../components/Experience'

const Main = () => {
  return (
    <main>
      <Home/>
      <Projects/>
      <About/>
      <Experience/>
      <Contact/>
    </main>
  )
}

export default Main