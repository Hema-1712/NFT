 import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Login() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setError('');
    console.log("Logging in with:", formData);
    // TODO: Add authentication logic here
    alert('Logged in successfully!');
};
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
           <div className="container text-dark mt-5 mb-5"data-aos="flip-right">
                      <div className="bg-dark shadow p-4 rounded mx-auto" style={{ maxWidth: '400px',borderRadius:'12px' }}data-aos="flip-right">
                        <h3 className="text-center text-light mb-4"data-aos="flip-right">mintspace
                             Login</h3>
                        {error && <div className="alert alert-danger"data-aos="flip-right">{error}</div>}
                
                        <form onSubmit={handleSubmit}>
                          <div className="mb-3"data-aos="flip-right">
                            <label className="form-label">Email address</label>
                            <input
                              type="email"
                              className="form-control"
                              name="email"
                              placeholder='mintspace@gmail.com'
                              value={formData.email}
                              onChange={handleChange}
                              required
                            />
                          </div>
                
                          <div className="mb-3"data-aos="flip-right">
                            <label className="form-label">Password</label>
                            <input
                              type="password"
                              className="form-control"
                              placeholder='*********'
                              name="password"
                              value={formData.password}
                              onChange={handleChange}
                              required
                            />
                          </div>
                
                          <button type="submit" className="btn btn-danger w-100"data-aos="flip-right">Log In</button>
                        </form>
                
                        <p className="text-center text-light mt-3">
                          Don’t have an account? <Link to="/signin" className='text-light' >
                                    SIGN UP</Link>
                        </p>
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
  
  export default Login;
  