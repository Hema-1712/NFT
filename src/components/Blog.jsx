
 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const allBlogs = [
    {
      id: 1,
      title: "Beginner’s Guide to NFTs",
      category: "NFT Basics",
      excerpt: "New to NFTs? Learn the basics of blockchain, minting, and how to start collecting digital art safely.",
    },
    {
      id: 2,
      title: "Top NFT Trends in 2025",
      category: "Market Trends",
      excerpt: "From gaming assets to AI-generated art, explore the hottest NFT trends shaping the market in 2025.",
    },
    {
      id: 3,
      title: "How Creators Earn with NFTs",
      category: "Creator Tips",
      excerpt: "Artists worldwide are monetizing their digital creations through NFTs. Here’s how royalties and sales work.",
    },
  ];

  const categories = ["All", "NFT Basics", "Market Trends", "Creator Tips"];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter blogs by search + category
  const filteredBlogs = allBlogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });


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
        <h1 className="fw-bold text-light">Our Blog</h1>
        <p className="text-light">Explore the latest news, guides, and stories from the NFT world.</p>
      </div>

      {/* Search & Filter */}
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search blog posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6 mb-2">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Blog Cards */}
      <div className="row g-4">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <div className="col-md-4" key={blog.id}>
              <div className="card h-100 shadow rounded">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{blog.title}</h5>
                  <span className="badge bg-primary mb-2">{blog.category}</span>
                  <p className="card-text text-dark">{blog.excerpt}</p>
                  <Link to={`/blog/${blog.id}`} className="btn btn-primary mt-auto">
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-light">No blog posts found.</p>
        )}
      </div>

      {/* Newsletter CTA */}
      <div className="mt-5 p-5 bg-light text-dark text-center rounded shadow">
        <h3 className="fw-bold">📩 Stay Updated</h3>
        <p>Subscribe to our newsletter for the latest drops, NFT news, and community updates.</p>
        <form className="d-flex justify-content-center">
          <input
            type="email"
            className="form-control w-50 me-2"
            placeholder="Enter your email"
            required
          />
          <button type="submit" className="btn btn-primary">Subscribe</button>
        </form>
      </div>
    </div>
  

          <div className="mt-5">
        <h3 className="fw-bold text-center mb-4">Frequently Asked Questions</h3>
        <div className="accordion" id="faqAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="q1">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#a1">
                How do I buy NFTs on your platform?
              </button>
            </h2>
            <div id="a1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Simply connect your crypto wallet, browse NFTs, and click "Buy Now" or "Place Bid".
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="q2">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a2">
                Which wallets are supported?
              </button>
            </h2>
            <div id="a2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                We support MetaMask, WalletConnect, Coinbase Wallet, and more multi-chain options.
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="q3">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a3">
                Do you allow multi-chain minting?
              </button>
            </h2>
            <div id="a3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Yes! We support Ethereum, Polygon, and Solana for minting and trading NFTs.
              </div>
            </div>
          </div>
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
  
  export default Blog;
  