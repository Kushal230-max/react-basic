import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
        <img src={props.img} alt="profile" />
      <h1>{props.user.name}</h1>
        <p>{props.user.title}</p>
        <p>{props.user.bio}</p>
        <button>Visit me</button>
    </div>
  )
}

export default Card
