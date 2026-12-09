import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    <div className="parent">
      <Card user={{ name: "Kushal Ghimire", title: "React Developer", bio: "lorem ipsum dolor sit amet, consectetur adipiscing elit",}} img="https://plus.unsplash.com/premium_photo-1776716130647-b55d75563b88?q=80&w=1094&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user={{ name: "John Doe", title: "JavaScript Developer", bio: "lorem ipsum dolor sit amet, consectetur adipiscing elit", }} img="https://plus.unsplash.com/premium_photo-1776716130675-211a227728b3?q=80&w=1188&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user={{ name: "Jane Smith", title: "Python Developer", bio: "lorem ipsum dolor sit amet, consectetur adipiscing elit" }} img="https://plus.unsplash.com/premium_photo-1670209984878-eecfacd5d604?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
    </div>
  )
}

export default App
