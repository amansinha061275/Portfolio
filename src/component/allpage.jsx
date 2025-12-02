import React from "react";
import Navbar from "./navbar";
import "./allpage.css";
import { useEffect,useState  } from "react";
import emailjs from "@emailjs/browser";
import "@fortawesome/fontawesome-free/css/all.min.css";




export default function AllPage() {
// home name blinking code
useEffect(() => {
  const text = "Aman Sinha";
  let index = 0;
  let isDeleting = false;
  const speed = 150; 
  const eraseSpeed = 80;

  function typeEffect() {
    const element = document.getElementById("typing-name");

    if (!isDeleting) {
      element.textContent = text.slice(0, index + 1);
      index++;

      if (index === text.length) {
        setTimeout(() => (isDeleting = true), 800); // pause before delete
      }
    } else {
      element.textContent = text.slice(0, index - 1);
      index--;

      if (index === 0) {
        isDeleting = false;
      }
    }

    setTimeout(typeEffect, isDeleting ? eraseSpeed : speed);
  }

  typeEffect();
}, []);
// home name blinking code


// project section code 

 const projectData = [
    {
      title: "Wanderlust Website",
      tech: "HTML, CSS, JavaScript, Node.js, Express, MongoDB",
      link: "https://github.com/amansinha061275/Wanderlust-Website.git",
      img: "hotel.jpg"
    },
    {
      title: "Business Website (Frontend)",
      tech: "HTML, CSS, JavaScript, React JS",
      link: "https://github.com/amansinha061275/business-website-frontend-react.git",
      img: "business.jpg"
    },
    {
      title: "QR Generator",
      tech: "React JS, API",
      link: "https://github.com/amansinha061275/QR-Generator.git",
      img: "qr.jpg"
    },
    {
      title: "Weather App",
      tech: "React JS, API",
      link: "https://github.com/amansinha061275/Weather-app-react.git",
      img: "weather.jpg"
    },
    {
      title: "OLA Ride Data Analysis",
      tech: "Power BI, Excel, MySQL",
      link: "https://github.com/amansinha061275/OLA-Ride-Data-Analysis.git",
      img: "ola.jpg"
    },
    {
      title: "Super Store Sales Dashboard",
      tech: "Power BI, Excel, MySQL",
      link: "https://github.com/amansinha061275/Super_Store-Sale-Dashboard.git",
      img: "sote.jpg"
    }
  ];

  //project section code 

  //internship section code 

   const internships = [
    {
      title: "NiceSoftTech – Software Training & Research Center",
      duration: "3 Months | 2023",
      description:
        "Completed a 3-month internship focused on standalone application development. Built the 'Retail Shop Management System' and gained experience in real-world software development, system design, documentation, and problem-solving.",
      img: "internship1.png"
    },
    {
      title: "CodSoft – Java Virtual Internship",
      duration: "4 Weeks | Dec 2023 - Jan 2024",
      description:
        "Successfully completed a Java Programming virtual internship. Worked on Java-based tasks and mini-projects, strengthening core Java concepts, OOP, logical problem solving, and backend programming skills.",
      img: "internship2.jpg"
    }
  ];

  //internship code section 

  // form section code 

const [form, setForm] = useState({
    name: "",
    email: "",
    title: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // Your EmailJS IDs
  const SERVICE_ID = "service_p8fgcbp";
  const TEMPLATE_ID = "template_ixs1ssa";
  const PUBLIC_KEY = "h22g2FSGtimcDeIiT";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const emailData = {
      name: form.name,
      email: form.email,
      title: form.title,
      message: form.message,
      time: new Date().toLocaleString(),
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, emailData, PUBLIC_KEY)
      .then(() => {
        setStatus("Message sent successfully!");
        setForm({ name: "", email: "", title: "", message: "" });
      })
      .catch((error) => {
        setStatus("Failed to send message. Please try again.");
        console.error(error);
      });
  };

  //form section code 

  return (
    <>
      <Navbar />

      {/* HOME */}
 <section id="home" className="home-section">
      <div className="home-left">
      <img src="/aman.png" alt="Aman Sinha" />
      </div>

      <div className="home-right">
      <h1 className="typing-container">
       Hi,I'm <span id="typing-name"></span>
      </h1>
     <p>
      I’m a Full-Stack Web Developer & Data Analyst who builds modern web applications and uses data to create meaningful insights. I enjoy solving challenges, designing clean UI, and developing smart solutions that improve user experience and business outcomes.
     </p>
     <a href="/AmanSinha_Fullstack developer.pdf" download className="resume-btn">
     Download Resume <span className="arrow">⬇</span>
     </a>
    </div>
  </section>

  

      {/* SKILLS */}

        <section id="skills" className="skills-section">
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-grid">

        {/* FRONTEND */}
        <div className="skill-box">
          <h3>Frontend</h3>
          <div className="skill-items">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React JS</span>
            <span>Redux</span>
            <span>Redux Thunk</span>
            <span>Tailwind CSS</span>
            <span>Material UI</span>
            <span>TypeScript</span>
          </div>
        </div>

        {/* BACKEND */}
        <div className="skill-box">
          <h3>Backend</h3>
          <div className="skill-items">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>Java</span>
            <span>Python</span>
            <span>C</span>
            <span>REST API</span>
          </div>
        </div>

        {/* DATABASE */}
        <div className="skill-box">
          <h3>Database</h3>
          <div className="skill-items">
            <span>MySQL</span>
            <span>MongoDB</span>
          </div>
            
            <h3>Data Analsyt</h3>
          <div className="skill-items">
            <span>Excel</span>
            <span>Power Bi</span>
            <span>Python</span>
            <span>Mysql</span>
            
          </div>
        </div>

      </div>
    </section>

      {/* EDUCATION */}
      <section id="education" className="education-section">
      <h2 className="edu-title">Education</h2>

      <div className="timeline">

        {/* MCA */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>Oriental Institute of Science and Technology, Bhopal</h3>
            <p className="degree">Master of Computer Applications (MCA)</p>
            <p className="year">2023 - 2025</p>
            <p className="result">CGPA: <span>8.18</span></p>
          </div>
        </div>

        {/* BCA */}
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>BD College, Patna</h3>
            <p className="degree">Bachelor of Computer Applications (BCA)</p>
            <p className="year">2020 - 2023</p>
            <p className="result">Percentage: <span>63.3%</span></p>
          </div>
        </div>

      </div>
    </section>


      {/* PROJECTS */}
        
        <section id="projects" className="projects-section">
      <h2 className="projects-title">My Projects</h2>

      <div className="projects-grid">
        {projectData.map((proj, index) => (
          <div key={index} className="project-card">
            
            {/* Project Thumbnail */}
            <div className="project-image">
              <img src={proj.img} alt={proj.title} />
            </div>

            <h3>{proj.title}</h3>
            <p className="tech">{proj.tech}</p>

            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
            >
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>

    {/* Internship */}

        <section id="internship" className="internship-section">
      <h2 className="internship-title">Internships</h2>

      <div className="internship-grid">
        {internships.map((item, index) => (
          <div key={index} className="intern-card">
            <div className="intern-img-box">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="intern-info">
              <h3>{item.title}</h3>
              <p className="intern-duration">{item.duration}</p>
              <p className="intern-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>


    {/* contact us  */}

      <section id="contact" className="contact-section">
      <h2 className="contact-title">Contact Me</h2>

      <div className="contact-container">
        <form className="contact-form" onSubmit={sendEmail}>
          <div className="input-group">
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Subject</label>
            <input
              type="text"
              name="title"
              placeholder="Your subject"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Your Message</label>
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="send-btn">
            Send Message
          </button>

          {status && <p className="status">{status}</p>}
        </form>
      </div>
    </section>

    {/* footer section */}

       <footer className="footer">

      <div className="footer-container">

        {/* LEFT SIDE */}
        <div className="footer-left">
          <h2>Aman Sinha</h2>
          <p>Full Stack Developer | Data Analyst</p>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📞 9117594062</p>
        </div>

        {/* SOCIAL ICONS */}
        <div className="footer-socials">

      <a
      href="https://www.linkedin.com/in/aman-kumar-sinha-a82a9a208/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
      >
    <i className="fa-brands fa-linkedin social-icon linkedin"></i>
     </a>

      <a
    href="https://github.com/amansinha061275"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
      >
    <i className="fa-brands fa-github social-icon github"></i>
    </a>

    </div>


      </div>

      {/* Bottom Text */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Aman Sinha — All Rights Reserved.
      </div>

    </footer>
    </>
  );
}


