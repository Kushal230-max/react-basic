import React from 'react'
import {BookBookmark} from 'lucide-react'

const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>Save <BookBookmark /></button>
        </div>
        <div className="center">
          <h3>{props.name} <span>{props.date}</span></h3>
          <h2>{props.post}</h2>
          <div>
            <h3>{props.tag1}</h3>
            <h3>{props.tag2}</h3>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.pay}$/hrs</h3>
            <p>{props.location}</p>

          </div>
          <button>Apply now</button>
        </div>
      </div>
    </div>
  )
}

export default Card
