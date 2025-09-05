
 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Store() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const resources = [
    {
      category: "🎥 Video Tutorials",
      items: [
        { title: "NFTs Explained in 5 Minutes", link: "#" },
        { title: "How to Mint Your First NFT", link: "#" },
        { title: "Top 5 NFT Marketplaces", link: "#" },
      ],
    },
    {
      category: "📖 Articles & Guides",
      items: [
        { title: "Beginner’s Guide to NFTs", link: "#" },
        { title: "How to Avoid NFT Scams", link: "#" },
        { title: "NFT Trends in 2025", link: "#" },
      ],
    },
    {
      category: "🛠 Tools & Marketplaces",
      items: [
        { title: "OpenSea", link: "https://opensea.io/" },
        { title: "Rarible", link: "https://rarible.com/" },
        { title: "MetaMask Wallet", link: "https://metamask.io/" },
      ],
    },
    {
      category: "👥 Communities",
      items: [
        { title: "NFT Reddit Community", link: "https://www.reddit.com/r/NFT/" },
        { title: "Discord NFT Servers", link: "#" },
        { title: "Twitter NFT Creators", link: "#" },
      ],
    },
  ];
const features = [
    {
      icon: "🌐",
      title: "Multi-Chain Support",
      desc: "Mint, trade, and collect NFTs across Ethereum, Polygon, and Solana seamlessly.",
    },
    {
      icon: "💳",
      title: "Secure Payments",
      desc: "Integrated crypto wallet support and fiat payment options for easy access.",
    },
    {
      icon: "🎨",
      title: "For Creators",
      desc: "Mint your art, music, and collectibles with simple tools — no coding needed.",
    },
    {
      icon: "📈",
      title: "For Collectors",
      desc: "Discover, trade, and showcase unique NFTs in your personal digital gallery.",
    },
  ];

  const steps = [
    { step: "1", title: "Connect Wallet", desc: "Sign up and securely link your crypto wallet." },
    { step: "2", title: "Explore NFTs", desc: "Browse trending collections and discover hidden gems." },
    { step: "3", title: "Buy / Mint", desc: "Purchase or create your own NFT in just a few clicks." },
    { step: "4", title: "Showcase", desc: "Display your collection in your digital gallery profile." },
  ];

  const blockchains = ["Ethereum", "Polygon", "Solana", "BNB Chain"];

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
      <div className="text-center mb-5">
        <h1 className="fw-bold text-light ">NFT Resources</h1>
        <p className="text-light">
          Explore hand-picked guides, tutorials, and communities to level up your NFT knowledge.
        </p>
      </div>

      {/* Resources Grid */}
      <div className="row g-4">
        {resources.map((section, index) => (
          <div className="col-md-6" key={index}>
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="fw-bold mb-3">{section.category}</h5>
                <ul className="list-unstyled">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="mb-2">
                      <a href={item.link} className="text-decoration-none" target="_blank" rel="noreferrer">
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

  
    <div className="container py-5">
      {/* Hero */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-light">Our Platform</h1>
        <p className="text-light">
          The all-in-one NFT platform for creators and collectors. Secure, fast, and community-driven.
        </p>
      </div>

      {/* Features */}
      <div className="row g-4 mb-5">
        {features.map((feature, index) => (
          <div className="col-md-6" key={index}>
            <div className="card h-100 shadow border-0">
              <div className="card-body text-center">
                <div className="fs-1 mb-3">{feature.icon}</div>
                <h5 className="fw-bold">{feature.title}</h5>
                <p className="text-dark">{feature.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How it Works */}
      <div className="mb-5">
        <h3 className="fw-bold text-center text-light mb-4">🚀 How It Works</h3>
        <div className="row g-4">
          {steps.map((s, index) => (
            <div className="col-md-3 text-center" key={index}>
              <div className="p-4 shadow rounded h-100">
                <div className="fs-2 fw-bold text-primary mb-2">{s.step}</div>
                <h6 className="fw-bold text-light">{s.title}</h6>
                <p className="text-light">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Supported Blockchains */}
      <div className="text-center mb-5">
        <h3 className="fw-bold text-light mb-3">⛓ Supported Blockchains</h3>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {blockchains.map((chain, index) => (
            <span key={index} className="badge bg-dark fs-6 p-3">
              {chain}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-dark text-white p-5 rounded shadow">
        <h3 className="fw-bold">Start Your NFT Journey Today</h3>
        <p>Join our platform, mint your first collectible, and explore the future of digital ownership.</p>
        <a href="#" className="btn btn-primary btn-lg mt-2">
          Get Started
        </a>
      </div>
    </div>


      {/* Call to Action */}
      <div className="mt-5 text-center p-5 bg-light text-dark rounded shadow">
        <h3 className="fw-bold ">🌍 Contribute Resources</h3>
        <p>Have a useful NFT article, video, or tool? Share it with our community!</p>
        <a href="#" className="btn btn-primary">Submit a Resource</a>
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
  
  export default Store;
  