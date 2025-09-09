import React from 'react'
import NavBar from '../components/NavBar'
function About() {
  return (
    <div>
      <NavBar/>
      <h1 style={{textAlign: "center", color: "blue"}}>
        About Page
      </h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro voluptate nisi nihil provident, maxime totam doloribus dolor corrupti natus iure?
      </p>
      <hr />
    </div>
  )
}

export default About
