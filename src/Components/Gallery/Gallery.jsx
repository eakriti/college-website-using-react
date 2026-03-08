import React from 'react'
import './Gallery.css'
import Button from '../Button';
const alldata = () => [
  {
    img: "img/gallery-1.png"
  },
  {
    img: "img/gallery-2.png"
  },
  {
    img: "img/gallery-3.png"
  },
  {
    img: "img/gallery-4.png"
  }

]

function Gallery() {
  return (
    <>
      <div className="gallery">
        <div className="gallery_content">
          <h1>Gallery</h1>
          <h3>Our Gallery</h3>
        </div>
        <div className="container">
          {
            alldata().map((item, index) => {
              return (
                <div className="gallery_img">
                  <img src={item.img} key={index} alt="gallery_img" />
                </div>
              )
            })
          }

        </div>
        <Button  className ="gallery_button"
        title="Contact us" bgcolor="bgWhite" color="textBlack"  />

      </div>

    </>
  )
}

export default Gallery

