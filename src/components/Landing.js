import { Link } from "react-router-dom";
function Landing(){
    return(
        <>
        <h1>Welocome to Our Website</h1>
        <p>If you want to visit website Please Login!!</p>
        <Link to="/Home">
            <button>Visit</button>
        </Link>
        </>
    )
}
export default Landing;