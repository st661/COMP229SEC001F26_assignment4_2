import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
    return (
        <div className="home">
            <h1>Welcome to my portfolio!</h1>
            <p>Thank you for visiting my portfolio. <br />Please explore the sections below to learn more about my background and experience!</p>
            <p>
                I am a passionate web developer with experience in creating dynamic and user-friendly websites. My expertise includes HTML, CSS, JavaScript, and various web development frameworks.
            </p>
            <br />
            <ul className="links">
                <li><Link to="/"><p><img src="/images/dogpad.png" />Home</p></Link></li><div className="bar" />
                <li><Link to="/about"><p><img src="/images/dogpad.png" />About Me</p></Link></li><div className="bar" />
                <li><Link to="/projects/all"><p><img src="/images/dogpad.png" />Projects</p></Link></li><div className="bar" />
                {/* <li><Link to="/education"><p><img src="/images/dogpad.png" />Education</p></Link></li><div className="bar" /> */}<li><Link to="/qualifications/all"><p><img src="/images/dogpad.png" />Education</p></Link></li><div className="bar" />
                <li><Link to="/services/all"><p><img src="/images/dogpad.png" />Services</p></Link></li><div className="bar" />
                <li><Link to="/contact"><p><img src="/images/dogpad.png" />Contact Me</p></Link></li>
            </ul>

            <br />
            <h1>Mission Statement</h1>
            <div className="statement">
                <p>My goal is to support people through IT skills; building websites, addressing internet security issues, and creating practial, user-friendly web applications. I am continually learning and improving, and I look forward to contributing these skills to help others in the near future✌️</p>
            </div>
        </div>
    );
}