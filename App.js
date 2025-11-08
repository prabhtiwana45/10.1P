// App.js
import React from 'react';
import './index.css';
import Newsletter from './Newsletter';

function App() {
  return (
    <div className="site">
      <div className="content-placeholder">
      </div>

      <div className="newsletter-wrap">
        <div className="newsletter-box">
          <h3>SIGN UP FOR OUR DAILY INSIDER</h3>
          <Newsletter />
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-column">
            <h4>Explore</h4>
            <ul>
              <li>Home</li>
              <li>Questions</li>
              <li>Articles</li>
              <li>Tutorials</li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li>FAQs</li>
              <li>Help</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div className="footer-column" style={{textAlign: 'right'}}>
            <h4>Stay connected</h4>
            <div className="social-icons">
              <img alt="fb" src="https://cdn-icons-png.flaticon.com/512/145/145802.png"/>
              <img alt="tw" src="https://cdn-icons-png.flaticon.com/512/145/145812.png"/>
              <img alt="ig" src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"/>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          DEV@Deakin &nbsp; | &nbsp; Privacy Policy &nbsp; | &nbsp; Terms &nbsp; | &nbsp; Code of Conduct
        </div>
      </footer>
    </div>
  );
}

export default App;
