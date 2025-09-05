
 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaTwitter, FaDiscord, FaTelegram } from "react-icons/fa";
import image1 from '../assets/images/c1.jpg';
import image2 from '../assets/images/c2.jpg';
import image3 from '../assets/images/c3.jpg';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const collections = [
    { id: 1, name: "CyberPunks", img: image1, price: "2.5 ETH" },
    { id: 2, name: "MetaArt", img: image2, price: "1.8 ETH" },
    { id: 3, name: "PixelMonsters", img: image3, price: "3.2 ETH" },
  ];

  const features = [
    { icon: "🔒", title: "Secure & Trusted", desc: "Built on blockchain with verified smart contracts." },
    { icon: "⚡", title: "Fast Transactions", desc: "Low gas fees & instant transfers." },
    { icon: "🎨", title: "For Creators", desc: "Mint NFTs without coding and earn royalties." },
  ];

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
       


    <div>
      {/* Hero Section */}
      <section className="text-center text-dark bg-light d-flex align-items-center" style={{ height: "90vh" }}>
        <div className="container">
          <h1 className="fw-bold display-4">Discover & Collect Unique NFTs</h1>
          <p className="lead mt-3">
            Explore digital art, gaming assets, and collectibles in one secure platform.
          </p>
          <div className="mt-4">
            <Link to="/store" className="btn btn-dark me-2">Explore Platform</Link>
            <Link to="/guide" className="btn btn-dark ">Learn NFTs</Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="container py-5">
        <h2 className="fw-bold text-center text-light mb-4">🔥 Featured Collections</h2>
        <div className="row g-4">
          {collections.map((col) => (
            <div className="col-md-4" key={col.id}>
              <div className="card h-100 shadow border-0">
                <img src={col.img} alt={col.name} className="card-img-top rounded" />
                <div className="card-body text-center">
                  <h5 className="fw-bold">{col.name}</h5>
                  <p className="text-dark">Floor Price: {col.price}</p>
                  <Link to={`/collections/${col.id}`} className="btn btn-primary">View Collection</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Features */}
      <section className=" py-5">
        <div className="container">
          <h2 className="fw-bold text-center text-light mb-4">⚡ Why Choose Us?</h2>
          <div className="row g-4">
            {features.map((f, index) => (
              <div className="col-md-4 text-center" key={index}>
                <div className="p-4 shadow-sm rounded bg-white h-100">
                  <div className="fs-1 mb-3">{f.icon}</div>
                  <h5 className="fw-bold">{f.title}</h5>
                  <p className="text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


    <div className="container py-5">
      <h2 className="fw-bold text-center text-light mb-4">📍 Contact Us</h2>
      <div className="row g-4 text-center">
        {/* Address */}
        <div className="col-md-4">
          <div className="p-4 shadow-sm rounded bg-light h-100">
            <FaMapMarkerAlt className="fs-1 text-primary mb-3" />
            <h5 className="fw-bold">Head Office</h5>
            <p className="text-dark">
              NFT & Digital Collectibles HQ <br />
              123 Blockchain Avenue, <br />
              Silicon Valley, CA 94016, USA
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="col-md-4">
          <div className="p-4 shadow-sm rounded bg-light h-100">
            <FaEnvelope className="fs-1 text-primary mb-3" />
            <h5 className="fw-bold">Email Us</h5>
            <p className="text-dark">support@mintspace.com</p>
            <p className="text-dark">partners@mintspace.com</p>
          </div>
        </div>

        {/* Phone */}
        <div className="col-md-4">
          <div className="p-4 shadow-sm rounded bg-light h-100">
            <FaPhoneAlt className="fs-1 text-primary mb-3" />
            <h5 className="fw-bold">Call / WhatsApp</h5>
            <p className="text-dark">+1 (555) 123-4567</p>
            <p className="text-dark">+91 98765 43210</p>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="text-center mt-5">
        <h5 className="fw-bold text-light mb-3">🌍 Join Our Community</h5>
        <div className="d-flex justify-content-center gap-4 fs-3">
          <a href="#" className="text-light"><FaTwitter /></a>
          <a href="#" className="text-light"><FaDiscord /></a>
          <a href="#" className="text-light"><FaTelegram /></a>
        </div>
      </div>
    </div>
 


      {/* Newsletter CTA */}
      <section className="bg-light text-dark text-center py-5">
        <div className="container">
          <h3 className="fw-bold">📩 Stay in the Loop</h3>
          <p>Get the latest NFT news, drops, and updates directly to your inbox.</p>
          <form className="d-flex justify-content-center mt-3">
            <input type="email" className="form-control w-50 me-2" placeholder="Enter your email" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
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
  
  export default Home;
  