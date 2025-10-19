import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Subudhendra Teertha Vidya Samaste (R)</h3>
            <p>Empowering underprivileged children through free quality education from LKG to 8th standard.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#impact">Our Impact</a></li>
              <li><a href="#founder">Founder's Story</a></li>
              <li><a href="#donate">Donate</a></li>
            </ul>
          </div>

          <div className="footer-section" style={{ flexGrow: 1, width: "350px" }}>
            <h4>Contact Us</h4>
            <div className="contact-info">
              <p><span className="contact-icon">📍</span><span className="contact-text">Guttala road, Hosaritti, Haveri - 581213</span></p>
              <p><span className="contact-icon">📧</span><span className="contact-text">subudendrateerthavidyasamste@gmail.com</span></p>
              <p><span className="contact-icon">📞</span><span className="contact-text">+91 9353170129</span></p>
              <p><span className="contact-icon">📞</span><span className="contact-text">+91 9632042844</span></p>
            </div>
          </div>
          <div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="https://www.facebook.com/profile.php?id=61582370227419&name=xhp_nt__fb__action__open_user" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Location</h4>
              <div className="social-links">
                <a
                  href="https://www.google.com/maps/place/14.889502,75.560688/data=!4m6!3m5!1s0!7e2!8m2!3d14.8895024!4d75.56068789999999?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI1LjMyLjAYACD67A0qmQEsOTQyNjc3MjcsOTQyODQ0NjAsOTQyMjMyOTksOTQyMTY0MTMsOTQyODA1NzYsOTQyMTI0OTYsOTQyMDczOTQsOTQyMDc1MDYsOTQyMDg1MDYsOTQyMTc1MjMsOTQyMTg2NTMsOTQyMjk4MzksOTQyODA4MzIsOTQyNzUxNjgsOTQyNzk2MTksNDcwODQzOTMsOTQyMTMyMDBCAklO&skid=c6cf8926-c69f-4d54-91fd-73925781f69e&g_st=aw" // Replace this with your location link
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Location"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 8.5c0 2.2 1.31 4.57 3.24 6.74L12 22l3.76-6.76C17.69 13.07 19 10.7 19 8.5 19 5.13 15.87 2 12 2zm0 11c-1.93 0-3.5-1.57-3.5-3.5S10.07 6 12 6s3.5 1.57 3.5 3.5S13.93 13 12 13z" />
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Subudhendra Teertha Vidya Samaste (R). All rights reserved. | Reg. No: DRHR/SOR/214/2022-2023</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
