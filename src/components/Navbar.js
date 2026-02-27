import { Link } from 'react-router-dom';
import './Navbar.css'; 
import logo from "../images/collegelogo-removebg-preview.png";
function Navbar({setUser}) {
  return (
    <nav id='navbar'>
        <Link to="/Home"><img src={logo} id="logo"></img></Link>
        <Link to="/Home">Home</Link>
        <Link to="/Courses">Courses </Link> 
        <Link to="/About">About Us </Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Facilities">Facilities</Link>
        <Link to="/Login"><button>Login</button></Link>
    </nav>
    );
}
export default Navbar;