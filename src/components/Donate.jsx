import { useEffect, useRef, useState } from 'react';
import './Donate.css';
import ScannerQR from '../assets/ScannerQR.jpeg'; // adjust path if needed


function Donate() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);



  return (
    <section id="donate" className={`donate ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="donate-container">
        <h2 className="section-title">Support Us - Donate Today</h2>
        <p className="donate-intro">
          Your donation can change a life. Every rupee helps us provide free education, books, meals, and a brighter future to children in need.
        </p>

        <div className="donate-content">
          <div className="donate-info">
            <h3>Why Your Donation Matters</h3>
            <div className="impact-list">
              <div className="impact-item">
                <span className="impact-icon">📚</span>
                <div>
                  <strong>₹500</strong>
                  <p>Provides books and supplies for one student for a month</p>
                </div>
              </div>
              <div className="impact-item">
                <span className="impact-icon">🍽️</span>
                <div>
                  <strong>₹1000</strong>
                  <p>Feeds a student nutritious meals for a month</p>
                </div>
              </div>
              <div className="impact-item">
                <span className="impact-icon">👨‍🏫</span>
                <div>
                  <strong>₹10000</strong>
                  <p>Sponsors a teacher's salary for one month</p>
                </div>
              </div>
              <div className="impact-item">
                <span className="impact-icon">🏫</span>
                <div>
                  <strong>₹20000</strong>
                  <p>Covers complete education for one child for a year</p>
                </div>
              </div>
            </div>
          </div>

          <div className="donate-action">
            <div className="qr-section">
              <h3>Scan to Donate</h3>
              <div className="qr-code-wrapper">
                <img
                  src={ScannerQR}
                  alt="QR Code for donation"
                  className="qr-code"
                />

                <p className="qr-helper">Scan with any UPI app</p>
              </div>
              <div className="payment-methods">
                <span className="payment-badge">GPay</span>
                <span className="payment-badge">PhonePe</span>
                <span className="payment-badge">Paytm</span>
                <span className="payment-badge">UPI</span>
              </div>
            </div>

            <button className="donate-button" style={{ color: "#fff" }}>
              Donate Now via Scanning QR Code provided using any Payment Gateway
            </button>



            <div className="bank-details">
              <h4>Bank Transfer Details</h4>
              <div className="bank-info">
                <p><strong>Account Name:</strong> SHRI SHRI DR SUBUDHENDRA TEERTHA VIDYA SAMSTHE HOSARITTI</p>
                <p><strong>Account Number:</strong> 6543002100000883</p>
                <p><strong>IFSC Code:</strong> PUNB0654300</p>
                <p><strong>Bank:</strong> Punjab National Bank</p>
              </div>
            </div>
          </div>
        </div>

        <div className="tax-benefit">
          <p>💡 All donations are tax-deductible under Section 80G of the Income Tax Act. The institution is also registered under Section 12A and is eligible for CSR contributions.</p>

        </div>
      </div>
    </section>
  );
}

export default Donate;
