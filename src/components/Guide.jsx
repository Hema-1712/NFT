
 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Guide() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const guides = [
    {
      title: "What is an NFT?",
      desc: "Understand the basics of Non-Fungible Tokens and how they work on blockchain.",
      link: "#",
    },
    {
      title: "How to Buy Your First NFT",
      desc: "Step-by-step guide on purchasing NFTs safely using crypto wallets.",
      link: "#",
    },
    {
      title: "Minting Your Own NFT",
      desc: "Learn how creators can tokenize digital art, music, and more.",
      link: "#",
    },
    {
      title: "NFT Security Tips",
      desc: "Avoid scams and protect your digital collectibles with these best practices.",
      link: "#",
    },
  ];

  const faqs = [
    {
      q: "Do I need cryptocurrency to buy NFTs?",
      a: "Yes, most NFTs are purchased with cryptocurrencies like Ethereum, Polygon, or Solana.",
    },
    {
      q: "Are NFTs only digital art?",
      a: "No, NFTs can be music, videos, in-game assets, real estate contracts, and much more.",
    },
    {
      q: "What’s the difference between fungible and non-fungible?",
      a: "Fungible items (like Bitcoin) are interchangeable, while non-fungible items (NFTs) are unique.",
    },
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
      

    <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center text-light mb-5">
        <h1 className="fw-bold">Learn NFTs</h1>
        <p className="text-light">
          Your one-stop hub for NFT knowledge — guides, FAQs, and resources to help you get started.
        </p>
      </div>

      {/* Guides Section */}
      <div className="row g-4 mb-5">
        {guides.map((guide, index) => (
          <div className="col-md-6" key={index}>
            <div className="card h-100 shadow rounded border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">{guide.title}</h5>
                <p className="card-text text-dark">{guide.desc}</p>
                <a href={guide.link} className="btn btn-primary">
                  Read More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="mb-5">
        <h3 className="fw-bold text-light  mb-4">❓ Frequently Asked Questions</h3>
        <div className="accordion" id="faqAccordion">
          {faqs.map((faq, index) => (
            <div className="accordion-item" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                >
                  {faq.q}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resources Section */}
      <div className="p-5 bg-light rounded shadow text-center">
        <h3 className="fw-bold">📚 More Resources</h3>
        <p className="text-muted">
          Explore our glossary, video tutorials, and step-by-step articles to dive deeper into NFTs.
        </p>
        <Link to="/store" className="btn btn-outline-primary">
          Explore Resources
        </Link>
      </div>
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
  
  export default Guide;
  