import React, { useRef } from 'react'
import './Testimonial.css'

const Testimonial = () => {
  const users = [
    { img: 'img/user-1.png', name: 'Emily Williams', from: 'Edusity, USA' },
    { img: 'img/user-2.png', name: 'William Jackson', from: 'Edusity, USA' },
    { img: 'img/user-3.png', name: 'Emily Williams', from: 'Edusity, USA' },
    { img: 'img/user-4.png', name: 'William Jackson', from: 'Edusity, USA' }
  ]

  const slider = useRef()
  const tx = useRef(0)  // <-- store translateX value

  const backward = () => {
    if (tx.current > -50) {
      tx.current -= 25
    }
    slider.current.style.transform = `translateX(${tx.current}%)`
  }

  const forward = () => {
    if (tx.current < 0) {
      tx.current += 25
    }
    slider.current.style.transform = `translateX(${tx.current}%)`
  }

  return (
    <div className="Testimonial">
      <div className="container">
        <img src="img/back-icon.png" alt="prev arrow" className="prev_btn" onClick={backward} />
        <img src="img/next-icon.png" alt="next arrow" className="next_btn" onClick={forward}/>

        <div className="slider">
          <ul ref={slider}>
            {users.map((item, index) => (
              <li key={index}>
                <div className="slide">
                  <div className="std_info">
                    <img src={item.img} alt="student_image" className="std_img" />
                    <div className="std_name">
                      <h3 className="textBlue">{item.name}</h3>
                      <span className="textGray">{item.from}</span>
                    </div>
                  </div>
                  <p className="textGray">
                    Choosing to pursue my degree at Edusity was one of the best
                    decisions I've ever made. The supportive community,
                    state-of-the-art facilities, and commitment to academic
                    excellence have truly exceeded my expectations.
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Testimonial
