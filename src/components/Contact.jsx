
 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaDiscord, FaTwitter, FaTelegram, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 return (
      <>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: '#003366' }} data-aos="fade-right">
              <div className="container-fluid justify-content-center">
                <Link className="navbar-brand text-white" to="/">MINTSPACE</Link>
                <Link to="/">
                                        <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                        </Link>
                <button className="navbar-toggler bg-light mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                  <span className="navbar-toggler-icon"></span>
                </button>
      
                <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                  <ul className="navbar-nav ms-auto">
                    <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                    <li className="nav-item mx-2"><Link to="/store" className="nav-link text-white">PLATFORM</Link></li>
                    <li className="nav-item mx-2"><Link to="/guide" className="nav-link text-white">LEARN PAGE</Link></li>
    
                     <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                    <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                     <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
    
    
                    <li className="nav-item mx-2"><Link to="/signin" className="nav-link text-white">SIGN IN</Link></li>
                                    <li className="nav-item"><Link to="/login" className="nav-link text-white">LOG IN</Link></li>
    
    
                  </ul>
                    <form class="d-flex">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
          <button className="btn btn-outline-success" type="submit">Search</button>
        </form>
                </div>
              
              </div>
               
          </nav>
            <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center text-light mb-5">
        <h1 className="fw-bold">Contact Us</h1>
        <p className="text-light">
          Have questions about NFTs, partnerships, or our marketplace?  
          We’d love to hear from you!
        </p>
      </div>

      <div className="row g-5">
        {/* Contact Form */}
        <div className="col-lg-7">
          <form className="p-4 shadow rounded bg-light">
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" placeholder="Enter your name" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" placeholder="Enter your email" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input type="text" className="form-control" placeholder="Subject" />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="5" placeholder="Write your message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="col-lg-5">
          <div className="p-4 shadow rounded bg-light text-dark">
            <h4>Get in Touch</h4>
            <p className="text-light">Our team is available 24/7 to help you.</p>
            <ul className="list-unstyled">
              <li className="mb-2"><FaEnvelope className="me-2" /> support@mintspace.com</li>
              <li className="mb-2"><FaPhoneAlt className="me-2" /> +91 94425 62610</li>
            </ul>
            <h5 className="mt-4">Join our Community</h5>
            <div className="d-flex gap-3 mt-2">
              <a href="#" className="text-white fs-4"><FaDiscord /></a>
              <a href="#" className="text-white fs-4"><FaTwitter /></a>
              <a href="#" className="text-white fs-4"><FaTelegram /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
     <div className="mt-5 p-4 shadow rounded bg-light">
        <h3 className="fw-bold">Collaborations & Partnerships</h3>
        <p>
          Are you a brand, artist, or project looking to launch NFTs?  
          Our team works with creators and enterprises to design custom drops and campaigns.  
        </p>
        <p>📧 partnerships@mintspace.com</p>
      </div>

      {/* Security Section */}
      <div className="mt-5 p-4 shadow rounded bg-danger text-white">
        <h5 className="fw-bold">⚠ Security Notice</h5>
        <p>
          We will never ask for your wallet’s private keys.  
          Support is available only via our official channels listed on this page.  
        </p>
      </div>
 <div className="container my-5">
      <div className="row g-4">
        {/* Business Hours */}
        <div className="col-md-6">
          <div className="p-4 shadow-sm rounded bg-light h-100">
            <h5 className="fw-bold mb-3">⏰ Business Hours</h5>
            <ul className="list-unstyled text-muted">
              <li>Monday – Friday: 9:00 AM – 7:00 PM (PST)</li>
              <li>Saturday: 10:00 AM – 4:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        {/* FAQ Quick Link */}
        <div className="col-md-6">
          <div className="p-4 shadow-sm rounded bg-light h-100 text-center">
            <h5 className="fw-bold mb-3">❓ Need Quick Help?</h5>
            <p className="text-muted">
              Check out our FAQ section for instant answers to common questions.
            </p>
            <Link to="/guide" className="btn btn-primary">
              Visit FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
      {/* Closing Line */}
      <div className="text-center text-light mt-5">
        <h4 className="fw-bold text-light">Let’s build the future of digital ownership together 🚀</h4>
      </div>
     <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                          <div className="footer-links">
<h3>MINTSPACE</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/guide">Learning page</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Get In Touch</Link></li>
               <li><Link to="/store">PLATFORM</Link></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Terms</a></li>
                <li><a href="#">Help and Support</a></li>
                <li><a href="#">Privacy Policy</a></li>
                  <li><a href="#">No Refund Policy</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>DEVELOPERS</h3>
              <ul>
                <li><a href="#">Support</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Legal</a></li>
                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Career</a></li>

                                <li><a href="#">Terms And Conditions</a></li>

              </ul>
            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
              <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" className="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>MINTSPACE &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Contact;
  