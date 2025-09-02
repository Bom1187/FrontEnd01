import{ BrowserRouter, Route, Routes} from "react-router-dom"

import About from "./screens/About.jsx"
import Contact from "./screens/Contact.jsx"
import Home from "./screens/Home.jsx"
import Register from "./screens/Register.jsx"
import Gallery from "./screens/Contact.jsx"
const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path ="/" element={<Home/>} />
      <Route path ="/about" element={<About />} />
      <Route path ="/contact" element={<Contact />} />
      <Route path ="/sau/iot/gallery" element={<Gallery />} />
      <Route path ="/user/register" element={<Register />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
