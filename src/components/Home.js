import "./Home.css";
import Navbar from "./Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
    <Navbar/>
    <div id="home">
    <section>
      <h1 id="heading">Welcome to Our Institution</h1>
      <p id="para">Shaping future leaders through quality education and innovation</p>
    </section>
    <section id="academic">
      <h2>Academic Programs</h2>
      <p>
        We offer a variety of undergraduate and postgraduate programs designed to meet current educational and industry requirements. Our programs aim to develop technical skills, critical thinking, and professional competence.
      </p>
    </section>
    <section id="campus">
      <h2>Campus Life</h2>
      <p>
        The campus provides a positive and engaging atmosphere with modern facilities, well-equipped laboratories, digital classrooms, and spaces that support both academic and extracurricular activities
      </p>
    </section>
    <section id="why">
      <h2>Why Choose Us</h2>
      <ul>
        <li>Experienced and dedicated faculty</li>
        <li>Student-focused learning approac</li>
        <li>Modern infrastructure and resources</li>
        <li>Strong academic support system</li>
      </ul>
    </section>
    <section id="updates">
      <h2>Latest Updates</h2>
      <ul>
        <li>Admissions Open for the Upcoming Academic Year</li>
        <li>Semester Examination Notifications</li>
        <li>Workshops and Student Activities</li>
      </ul>
    </section>
    </div>
    <Footer/>
    </>
  );
}

export default Home;
