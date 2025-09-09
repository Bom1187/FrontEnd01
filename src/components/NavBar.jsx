import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div style={{textAlign: "center", textDecoration: "none"}}>
        <Link to="/">Home </Link> |
        <Link to="/about"> About</Link> |
        <Link to="/contact"> Contact</Link> |
        <Link to="/user/register"> Register</Link> |
        <Link to="/sau/iot/gallery"> Gallery</Link> |
        <hr />
    </div>
  )
}

export default NavBar
