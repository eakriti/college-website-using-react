import React from 'react'
import './Contact.css'
import ContactForm from './ContactForm/ContactForm'
const icons = [
  {
    img: 'img/mail-icon.png',
    content: 'Contact@GreatStack.dev'
  },
  {
    img: 'img/phone-icon.png',
    content: '+1 123-456-7890'
  },
  {
    img: 'img/location-icon.png',
    content: '77 Massachusetts Ave, Cambridge MA 02139, United States'
  }
]

function Contact() {
  return (
    <>
      <div className="Contact">
        <h3>Contact</h3>
        <h1>Get In Touch</h1>
        <div className="container">
          <div className="Contact_social">
            <h2>Send us a message
              <img src={'img/msg-icon.png'} alt="msg-icon" />
            </h2>
            <p className="textGray">Feel free to reach out through contact form or find our contact information below.
              Your feedback, questions, and suggestions are important to us as we strive to
              provide exceptional service to our university community.
            </p>
            <ul>
              {
                icons.map((item, index) => {
                  return <li key={index}><img src={item.img} alt="icon" /><p className='textGray'>{item.content}</p></li>
                })
              }
            </ul>
          </div>
          <div className="ContactForm"><ContactForm /></div>

        </div>
      </div>
    </>
  )
}

export default Contact

