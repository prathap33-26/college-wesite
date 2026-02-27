import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Courses.css";
function Courses(){
    return(
        <>
        <Navbar/>
        <div id="courses">
        <h1>Our Courses</h1>
        <section id="overview">
            <h2>Academic Programs Overview</h2>
            <p>Our institution offers a wide range of academic programs designed to build strong technical knowledge and professional skills. The courses are structured to balance theory and practical learning, helping students succeed in their careers</p>
        </section>
        <section id="ug">
            <h2>Undergraduate Programs</h2>
        <ul>
            <li>Computer Science and Engineeing</li>
            <li>Electronics and Electrical Engineering</li>
            <li>Civil Engineering</li>
            <li>Mechanical Engineering</li>
            <li>Artificial Intelligence</li>
            <li>Electrical Electronics Engineeing</li>
        </ul>
        </section>
        <section id="pg">
            <h2>Postgraduate Programs</h2>
            <ul>
                <li>Master of Technology (M.Tech)</li>
                <li>Master of Business Administration (MBA)</li>
            </ul>
        </section>
        <section id="learnaprc">
            <h2>Teaching and Learning Approach</h2>
            <p>Our teaching approach combines classroom instruction, practical sessions, projects, and seminars. Students are encouraged to actively participate in learning activities that improve critical thinking and innovation</p>
        </section>
        <section id="careersupport">
            <h2>Career and Skill Development</h2>
            <p>We support students through skill development programs, workshops, and training sessions that prepare them for placements, higher studies, and professional growth.</p>
        </section>
        </div>
        <Footer/>
        </>
    )
}
export default Courses;