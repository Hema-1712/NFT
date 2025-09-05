
 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/a.jpg';
import bimage from '../assets/images/aa.jpg';

function About() {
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
      <div className="container mt-5 mb-5">
         <img 
              src={aimage}
              alt="Who We Are" 
              className="img-fluid rounded shadow"
            />
      </div>
    <div className="about-page text-light py-5">
      {/* Hero Section */}
      <section className="text-center py-5" data-aos="fade-up">
        <h1 className="display-4 fw-bold">About Us</h1>
        <p className="lead text-light">Discover, Collect & Own the Future of Digital Assets</p>
       
      </section>

      {/* Who We Are */}
      <section className="container my-5" data-aos="fade-right">
        <div className="row align-items-center text-light">
          <div className="col-md-6 text-light">
            <h2 className="fw-bold text-light">Who We Are</h2>
            <p>
              At <strong>MINTSPACE</strong>, we believe digital ownership is the future. 
              Our platform is a hub for creators, collectors, and innovators who want to explore 
              the world of <strong>NFTs</strong> and <strong>digital collectibles</strong>.
            </p>
             <p>
          Welcome to MINTSPACE, the future of digital ownership.
We are a next-generation NFT marketplace designed to empower artists, collectors, and innovators across the globe. Our mission is simple – to make digital assets more accessible, transparent, and secure through the power of blockchain technology.

 we believe every digital creation has value. Whether it’s art, music, gaming items, or rare collectibles, we provide a trusted platform where creators can mint, showcase, and sell their work while collectors discover and invest in unique digital assets.

With cutting-edge technology, low transaction fees, and multi-chain support, we’re building a thriving community where creativity meets opportunity.
        </p>
          </div>
          <div className="col-md-6 text-center text-light">
            <img 
              src={bimage}
              alt="Who We Are" 
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container my-5 text-light" data-aos="fade-left">
        <div className="row text-light">
          <div className="col-md-6 mb-4">
            <div className="p-4 ">
              <h3 className="fw-bold text-light">Our Mission</h3>
              <p className='text-light'>
                To empower creators by giving them tools to showcase, mint, and monetize their 
                work, while offering collectors a trusted space to discover and own rare digital assets.
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="p-4 ">
              <h3 className="fw-bold text-light">Our Vision</h3>
              <p className='text-light'>
                To become a leading global destination for digital ownership, where every artist, 
                musician, gamer, and innovator can thrive in the decentralized economy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container my-5" data-aos="zoom-in">
        <h2 className="fw-bold text-center text-light mb-4">Why Choose Us</h2>
        <div className="row text-center">
          <div className="col-md-3 mb-4">
            <div className="p-4 bg-light text-dark ">
              🚀 <h5 className="fw-bold mt-2">Easy & Fast</h5>
              <p className="text-dark">Seamless user experience for beginners & experts.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-4  bg-light text-dark ">
              🔒 <h5 className="fw-bold mt-2">Secure & Transparent</h5>
              <p className="text-dark">Every transaction is verified on blockchain.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-4  bg-light text-dark ">
              🎨 <h5 className="fw-bold mt-2">For Creators</h5>
              <p className="text-dark">Set royalties & keep earning from resales.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-4  bg-light text-dark ">
              🌍 <h5 className="fw-bold mt-2">Global Reach</h5>
              <p className="text-dark">Join a worldwide network of collectors & fans.</p>
            </div>
          </div>
        </div>
      </section>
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
  
  export default About;
  