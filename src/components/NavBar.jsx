import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div style={{textAlign: "center", textDecoration: "none"}}>
        <Link to="/">Home </Link> |
        <Link to="/About"> About</Link> |
        <Link to="/Contact"> Contact</Link> |
        <Link to="/Register"> Register</Link> |
        <Link to="/Gallery"> Gallery</Link> |
        <hr />
    </div>
  )
}

export default NavBar
