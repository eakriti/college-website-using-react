import React from 'react'
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Button({ bgcolor, color, title }) {
  return (
    <>
      <button className={`${bgcolor} ${color}`}>
        {title}
        <span>
          <FontAwesomeIcon icon={faArrowRightLong} />
        </span>
      </button>
    </>
  )
}

export default Button
