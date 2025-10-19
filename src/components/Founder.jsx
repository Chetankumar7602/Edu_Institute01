import { useEffect, useRef, useState } from 'react';
import './Founder.css';
import FounderImg from '../assets/MyImg.jpeg'; // adjust path if needed

function Founder() {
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
    <section id="founder" className={`founder ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="founder-container">
        <h2 className="section-title">Meet Our Founder</h2>
        <div className="founder-content">
          <div className="founder-image-wrapper">
            <img
              src={FounderImg}
              alt="Institute Founder"
              className="founder-image"
            />
            <div className="founder-quote-box">
              <p className="founder-quote" style={{ color: "#fff" }}>
                "Education is the most powerful weapon we can use to change the world. Every child deserves a chance to dream."
              </p>
            </div>
          </div>
          <div className="founder-bio">
            <h3 className="founder-name">Dr. Siddalingesh Ankalkoti</h3>
            <p className="founder-title">Founder & Director</p>
            <div className="founder-story">
              <p>
                Dr. Siddalingesh Ankalkoti founded Subudhendra Teertha Vidya Samaste (R) in 2022 with a simple yet powerful vision: to provide quality education to every child, regardless of their economic background. Growing up in a small village himself, Dr. Ankalkoti understood the transformative power of education firsthand.
              </p>
              <p>
                Driven by a deep sense of social responsibility, Dr. Ankalkoti set out on a mission to ensure that every child, regardless of their financial or social background, has access to quality education. He believed that education is the most powerful tool to bring equality and uplift communities. His dream was not to build just a school, but a movement — one that empowers underprivileged children and gives them the opportunity to learn, grow, and lead a better life. With this vision, Subudhendra Teertha Vidya Samaste (R) was founded to offer free, English-medium education to children who could not afford it.
              </p>
              <p>
                What began as a small effort filled with care and kindness has now grown into a place of hope for hundreds of children. Dr. Ankalkoti has always focused on helping society — not just by giving children good education, but also by helping them become confident, kind, and responsible people. The school now teaches students from LKG to 8th standard, giving them knowledge, values, and a bright future. His hard work continues to inspire many others to support this good cause. It shows that one person’s dedication to education can change many lives and help build a better community.
              </p>
              <div className="founder-achievements">
                <h4>Recognition & Achievements</h4>
                <ul>
                  <li>National Award for Excellence in Social Service (2022)</li>
                  <li>Recognized by nine trustees for his community service and was awarded state-level honors</li>
                  <li>Featured in Vijay Karnataka newspaper (2022)</li>
                  <li>Honorary Doctorate in Social Work (2021)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Founder;
