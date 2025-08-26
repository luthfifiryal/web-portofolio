import React from 'react'
import './About.css'
import Foto from '../../assets/foto.jpg'
import Beams from '../beams/Beams'

const About = () => {
  return (
    <div className='wadah' id='about'>
        <div className='Beams'>
            <Beams
                beamWidth={1}

                beamHeight={25}

                beamNumber={100}

                lightColor="#ffffff"

                speed={2}

                noiseIntensity={1.75}

                scale={0.2}

                rotation={12}
            />
        </div>
        <h1 className='h1'>About Me</h1>
        <p className='p'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non aut veniam eaque neque labore, explicabo quis praesentium cumque aliquid, voluptatibus est totam voluptate amet nostrum porro voluptas ut. Atque enim porro aperiam inventore deserunt consectetur. Atque voluptates sequi officiis corrupti aliquid, minima officia praesentium laudantium, illum, nisi dolore sit alias dignissimos aliquam possimus maiores minus ducimus doloremque eaque optio quod! Tempore incidunt adipisci quisquam nesciunt numquam facere recusandae! Cumque ut praesentium rem dolores laudantium dolor eius tenetur voluptates nostrum, neque nulla distinctio. Harum id reiciendis dolore quos sit? Quos incidunt reiciendis voluptatibus ut deserunt magni nostrum nam, neque facere dolor voluptatum! Neque in impedit porro, fuga quibusdam quis maxime non aperiam rerum odit consequatur eligendi, iure laborum dolore, quam reiciendis.</p>
        <div className='card'>
            <ul>
                <li>
                    <a href="">
                        <h1 className='projekname'>Project 1</h1>
                        <img src={Foto} alt="" />
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perferendis voluptas eum praesentium repellat doloremque.</p>
                    </a>
                </li>
                <li>
                    <a href="">
                        <h1 className='projekname'>Project 2</h1>
                        <img src={Foto} alt="" />
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perferendis voluptas eum praesentium repellat doloremque.</p>
                    </a>
                </li>
                <li>
                    <a href="">
                        <h1 className='projekname'>Project 3</h1>
                        <img src={Foto} alt="" />
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perferendis voluptas eum praesentium repellat doloremque.</p>
                    </a>
                </li>
                <li>
                    <a href="">
                        <h1 className='projekname'>Project 4</h1>
                        <img src={Foto} alt="" />
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perferendis voluptas eum praesentium repellat doloremque.</p>
                    </a>
                </li>    
                <li>
                    <a href="">
                        <h1 className='projekname'>Project 5</h1>
                        <img src={Foto} alt="" />
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis perferendis voluptas eum praesentium repellat doloremque.</p>
                    </a>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default About