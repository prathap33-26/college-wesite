import "./Facilities.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import libimg from "../images/libraryimg.jpg";
import comlab from "../images/comlabs.jpg";
import labs from "../images/labs1.jpg";
import classimg from "../images/classromimg.jpg";
import sportimg from "../images/sportimg.jpg";
import canteenimg from "../images/canteenimg.jpg";
function Facilities(){
    return(
        <>
        <Navbar/>
        <div id="facilities">
            <h1>Our Facilities</h1>
            <section id="library">
                <h2>Library and Learning Resources</h2>
                <p>The library provides a quiet and resource-rich environment for learning and research. It includes a wide collection of academic books, reference materials, journals, and digital resources to support students and faculty</p>
                <img src={libimg}/>
            </section>
            <section id="compLabs">
                <h2>Computer Laboratories</h2>
                <p>Well-equipped computer labs with updated systems and software are available to enhance practical learning. These labs help students gain hands-on experience in programming, design, and technical applications.</p>
                <img src={comlab}/>
            </section>
            <section id="labs">
                <h2>Science and Engineering Laboratories</h2>
                <p>Modern laboratories support experimental learning and practical understanding of concepts. Safety measures and proper equipment are maintained to ensure an effective learning experience.</p>
                <img src={labs}/>
            </section>
            <section id="classrooms">
                <h2>Smart and Spacious Classrooms</h2>
                <p>Classrooms are designed to be comfortable and interactive, supporting effective teaching and learning. Audio-visual tools and digital resources are used to enhance classroom sessions.</p>
                <img src={classimg}/>
            </section>
            <section id="sports">
                <h2>Sports and Recreation Facilities</h2>
                <p>Facilities for indoor and outdoor sports encourage physical fitness, teamwork, and overall student development. Students are motivated to participate in sports and recreational activities.</p>
                <img src={sportimg}/>
            </section>
            <section id="canteen">
                <h2>Canteen</h2>
                <p>The cafeteria provides hygienic and affordable food options for students and staff. It offers a comfortable space for relaxation and social interaction.</p>
                <img src={canteenimg}/>
            </section>
        </div>
        <Footer/>
        </>
    )
}
export default Facilities;