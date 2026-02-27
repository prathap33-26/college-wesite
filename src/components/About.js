import "./About.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import aboutimg from "../images/aboutimg.jpg";
function About({image }) {
  return (
    <>
    <Navbar/>
    <div id="About">
      <h1>About Our Institution</h1>
      <section id="intro">
        <h2>Who We Are</h2>
        <p>Our institution is committed to delivering quality education that empowers students with knowledge, skills, and values. We strive to create a supportive learning environment that encourages academic excellence and personal growth</p>
      </section>
      <section id="vision">
        <h2>Our Vision</h2>
        <p>To be a center of excellence in education by nurturing talent, promoting innovation, and preparing students to meet global challenges with confidence and integrity</p>
      </section>
      <section id="mission">
        <h2>Our Mission</h2>
        <ul>
          <li>To provide high-quality education through experienced faculty and modern teaching methods</li>
          <li>To encourage critical thinking, creativity, and lifelong learning</li>
          <li>To support students in achieving academic and professional success</li>
        </ul>
      </section>
      <section id="eduapprc">
        <h2>Our Educational Approach</h2>
        <p>We follow a student-centered learning approach that combines theoretical knowledge with practical application. Our curriculum is designed to meet industry standards and prepare students for real-world challenges</p>
      </section>
      <section id="values">
        <h2>Our Core Values</h2>
        <ul>
          <li>Academic excellence</li>
          <li>Integrity and ethics</li>
          <li>Innovation and continuous improvement</li>
          <li>Respect and inclusivity</li>
        </ul>
      </section>
    </div>
    <Footer/>
    </>
  );
}

export default About;
