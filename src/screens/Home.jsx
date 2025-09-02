import React from 'react'
import NavBar from '../components/NavBar'
function Home() {
  return (
    <div>
      <NavBar/>
      <h1 style={{textAlign: "center", color: "blue"}}>
        Home Page
      </h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro voluptate nisi nihil provident, maxime totam doloribus dolor corrupti natus iure?
      </p>
      <hr />
    </div>
  )
}

export default Home
