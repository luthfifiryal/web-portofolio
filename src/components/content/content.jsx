import React from 'react'
import mainImage from '../../assets/fotogwejh.png'
import './content.css'

const content = () => {
  return (
    <div className='content' id='home'>
      <div className="container">
        <div className="biografi">
          <div className="name">
            <h3>こんにちは</h3>
            <h2>I'm <span>Luthfi Firyal</span></h2>
            <h1>And i'm a <span>Web Developer</span></h1>
            <h2>Based in Konoha.</h2>
            <p>As a Web Developer, I focus on creating impactful digital products that blend functionality with design. My goal is to build scalable and high-performing websites that help people connect, share, and grow in the digital world.</p>
          </div>
          <div className="icon-btn">
            <ul>
              <li><a href=""><i class="bi bi-instagram"></i></a></li>
              <li><a href=""><i class="bi bi-youtube"></i></a></li>
              <li><a href=""><i class="bi bi-facebook"></i></a></li>
              <li><a href=""><i class="bi bi-github"></i></a></li>
            </ul>
            <div className='btn'>
              <button className='cv'>View My Cv</button>
              <button className='hire'>Hire Me</button>
            </div>
          </div>
          </div>
          <div className='foto'>
            <img src={mainImage} alt="" />
          </div>
      </div>
    </div>
  )
}

export default content
