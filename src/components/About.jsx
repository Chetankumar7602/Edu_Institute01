import { useEffect, useRef, useState } from 'react';
import './About.css';
import pic1 from "../assets/pic1.jpeg"
import pic4 from "../assets/pic4.jpeg"
import pic5 from "../assets/pic5.jpeg"
import pic6 from "../assets/pic6.jpeg"

function About() {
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
    <section id="about" className={`about ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="about-container">
        <h2 className="section-title">About Our Institution</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              We are dedicated to transforming lives through education. Our school provides completely free education to underprivileged children from LKG to 8th standard, ensuring that every child has access to quality English medium education regardless of their economic background.
            </p>
            <div className="about-features">
              <div className="feature-card">
                <span className="feature-icon">📖</span>
                <h3>Free Education</h3>
                <p>Complete free education from LKG to 8th standard with no hidden costs</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🌍</span>
                <h3>English Medium</h3>
                <p>Quality English medium instruction to help students excel globally</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🏫</span>
                <h3>Modern Infrastructure</h3>
                <p>Well-equipped classrooms and resources for holistic development</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🌟</span>
                <h3>Bright Future</h3>
                <p>Empowering children with skills and knowledge for a better tomorrow</p>
              </div>
            </div>
          </div>
          <div className="about-images">
            <div className="image-grid">
              <img src={pic5} alt="School activities" />
              <img src={pic6} alt="Happy students" />
              <img src={pic4} alt="Children studying" />
              <img src={pic1} alt="Students in classroom" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
