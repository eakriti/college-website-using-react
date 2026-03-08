import React from 'react'
import './Program.css'


const allimg = [
  {
    img: "/img/a1.png",
    icon: "/img/user-1.png",
    degree: "Graduation Degree"
  },
  {
    img: "/img/a2.png",
    icon: "/img/user-2.png",
    degree: "Master Degree"
  },
  {
    img: "/img/a3.png",
    icon: "/img/user-3.png",
    degree: "Post Graduation"
  }
]
function Program() {
  return (
    <>
      <div className='Program'>
        <h2>What We Offer</h2>
        <h3>OUR PROGRAM</h3>
        <div className="container">
          {
            allimg.map((item, index) => {
              return (
                <div className="program_section" key={index}>
                  <img src={item.img} alt="program-img" />
                  <div className="content">
                    <img src={item.icon}></img>
                    <h4>{item.degree}</h4>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default Program

