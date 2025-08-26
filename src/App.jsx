import React from 'react'
import Navbar from './components/navbar/navbar'
import Content from './components/content/content'
import About from './components/aboutMe/About'
import Waves from './components/waves/Waves'

const App = () => {
  return (
    <div>
      <Navbar  />
      <Content />
      <About />
      <Waves

        lineColor="#000000"

        backgroundColor="rgba(255, 255, 255, 0.2)"

        waveSpeedX={0.02}

        waveSpeedY={0.01}

        waveAmpX={40}

        waveAmpY={20}

        friction={0.9}

        tension={0.01}

        maxCursorMove={120}

        xGap={12}

        yGap={36}

      />
    </div>
  )
}

export default App