import "./Contact.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
function Contact(){
    return(
        <>
        <Navbar/>
        <div id="contact">
            <h1>Contact Us</h1>
            <section id="gettouch">
                <h2>Get in Touch With Us</h2>
                <p>We are always available to assist students, parents, and visitors. Feel free to contact us for any queries related to admissions, courses, or general information.</p>
            </section>
            <section id="contactinfo">
                <h2>Contact Information</h2>
                <p><b>Address:</b></p><br/>
                <p> PL Institution, Main Road, City, State, India</p><br/>
                <p><b>Phone:</b></p><br/>
                <p>9876543210</p><br/>
                <p><b>Email:</b></p><br/>
                <p>PLinstitution@gmail.com</p>
            </section>
            <section id="hours">
                <h2>Office Hours</h2>
                <ul>
                    <li>Monday to Friday: 9:00 AM – 5:00 PM</li>
                    <li>Saturday: 9:00 AM – 1:00 PM</li>
                    <li>Sunday: Closed</li>
                </ul>
            </section>
            <section id="contactform">
                <h2>Send Us a Message</h2>
                <form>
                    Email:<input type="email" placeholder="Enter the Email"/><br/>
                    Name:<input type="text" placeholder="Enter the Name"/><br/>
                    <textarea placeholder="Enter your message"></textarea>
                </form>
            </section>
            <section id="stayconnect">
                <h2>Stay Connected</h2>
                <p>Follow us for updates, announcements, and events. We encourage students and visitors to stay connected and informed.</p>
            </section>
        </div>
        <Footer/>
        </>
    )
}
export default Contact;