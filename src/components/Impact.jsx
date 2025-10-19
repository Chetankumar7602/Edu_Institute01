import { useEffect, useRef, useState } from 'react';
import './Impact.css';
import picNew1 from "../assets/picNew1.jpg";
import picNew2 from "../assets/picNew2.jpg";
import picNew3 from "../assets/picNew3.jpeg";
import picNew4 from "../assets/picNew4.jpeg";
import picNew5 from "../assets/picNew5.png";
import picNew6 from "../assets/picNew6.jpg";
import picNew7 from "../assets/picNew7.jpg";
import picNew8 from "../assets/picNew8.jpg";
import picNew9 from "../assets/picNew9.jpg";
import picNew10 from "../assets/picNew10.jpg";
import picNew11 from "../assets/picNew11.jpg";
import picNew12 from "../assets/picNew12.jpg";
import picNew13 from "../assets/picNew13.jpg";
import picNew14 from "../assets/picNew14.jpg";
import picNew15 from "../assets/picNew15.jpg";
import picNew16 from "../assets/picNew16.jpg";
import Thumb from "../assets/Thumb1.jpeg";
import vid1 from "../assets/vid1.mp4";

function Impact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const videoRef = useRef(null);

  const openVideo = () => {
    setIsClosing(false);
    setIsVideoOpen(true);
  };

  // autoplay the video when overlay opens (user interaction already triggered play)
  useEffect(() => {
    if (!isVideoOpen) return;
    const tryPlay = async () => {
      try {
        if (videoRef.current) {
          // start from beginning
          try { videoRef.current.currentTime = 0; } catch { }
          const playPromise = videoRef.current.play();
          if (playPromise && playPromise.catch) playPromise.catch(() => { });
        }
      } catch (e) {
        // ignore autoplay errors
      }
    };
    // small timeout to ensure element is mounted
    const t = setTimeout(tryPlay, 50);
    return () => clearTimeout(t);
  }, [isVideoOpen]);

  const closeVideo = () => {
    // If fullscreen, exit first
    const exitThenClose = async () => {
      try {
        if (document.fullscreenElement) {
          await (document.exitFullscreen ? document.exitFullscreen() : Promise.resolve());
        }
      } catch (e) {
        // ignore
      }
      // pause the video (if playing) then play closing animation and hide
      try {
        if (videoRef.current) {
          videoRef.current.pause();
          // optionally reset to start: uncomment the next line if desired
          // videoRef.current.currentTime = 0;
        }
      } catch (e) {
        // ignore
      }
      setIsClosing(true);
      setTimeout(() => {
        setIsVideoOpen(false);
        setIsClosing(false);
      }, 320);
    };

    exitThenClose();
  };

  const toggleFullscreen = async () => {
    try {
      const el = videoRef.current;
      if (!el) return;
      if (document.fullscreenElement) {
        await (document.exitFullscreen ? document.exitFullscreen() : Promise.resolve());
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isVideoOpen) closeVideo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isVideoOpen]);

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
    <section id="impact" className={`impact ${isVisible ? 'visible' : ''}`} ref={sectionRef}>
      <div className="impact-container">
        <h2 className="section-title">Our Visionary Impact</h2>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">500+</span>
            <span className="stat-label">Students to be Educated</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">25</span>
            <span className="stat-label">Expected years of Service to the Community</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">100%</span>
            <span className="stat-label">Expected Success Rate</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">25+</span>
            <span className="stat-label">Dedicated Teachers to Join Our Team</span>
          </div>
        </div>

        <div className="testimonials">
          <h3 className="subsection-title">Future Aspirations</h3>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p className="testimonial-text">
                "This school will change lives. I never imagined I could receive quality education, but I believe that with the support of the teachers here, I can pursue my dream of becoming an engineer."
              </p>
              <p className="testimonial-author">- Veerappa Kumar, Prospective Student</p>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "As a parent, I'm excited for my children to receive free education in English. I know they’ll gain valuable knowledge and skills, and have a bright future ahead."
              </p>
              <p className="testimonial-author">- Rekha Gopali, Parent of a Prospective Student</p>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">
                "This school promises to be a blessing to our community. I can already see children who, once without hope, will soon dream of becoming doctors, teachers, and leaders."
              </p>
              <p className="testimonial-author">- Mr. Kalledevar, Community Leader</p>
            </div>
          </div>
        </div>

        <div className="gallery">
          <h3 className="subsection-title">Community Service Through the Lens: A Visual Journey of Impact</h3>
          <h4 className="subsection-title-1">A glimpse into the transformative community service initiatives that have brought hope and change</h4>
          <div className="gallery-grid">
            <img src={picNew1} style={{ objectFit: "cover", objectPosition: "top" }} alt="Students learning" />
            <img src={picNew2} style={{ objectFit: "cover", objectPosition: "top" }} alt="Classroom activities" />
            <img src={picNew3} style={{ objectFit: "cover", objectPosition: "top" }} alt="Group study" />
            <img src={picNew4} style={{ objectFit: "cover", objectPosition: "top" }} alt="Happy children" />
            <img src={picNew5} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew6} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew7} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew8} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew9} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew10} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew11} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew12} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew13} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew14} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew15} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
            <img src={picNew16} style={{ objectFit: "cover", objectPosition: "top" }} alt="School events" />
          </div>
        </div>

        <div className="videos">
          <h3 className="subsection-title">A Video Glimpse!</h3>
          <div className="video-grid">
            <div className="video-container">
              {/* Inline thumbnail area that swaps to video on click */}
              {!isVideoOpen && (
                <div
                  className="video-thumbnail"
                  onClick={openVideo}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter') openVideo(); }}
                ><img
                    src={Thumb}
                    style={{ objectFit: 'cover', objectPosition: 'top' }}
                    alt="Video thumbnail"
                    className="thumbnail-image"
                  />

                  <div className="thumbnail-play">▶</div>
                </div>
              )}

              {isVideoOpen && (
                <div className={`video-inline ${isClosing ? 'closing' : 'open'}`}>
                  <video
                    id="video"
                    ref={videoRef}
                    className="video-player-inline"
                    controls
                    playsInline
                  >
                    <source src={vid1} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="video-inline-controls">
                    <button className="close-inline-btn" onClick={closeVideo} aria-label="Close video">✕</button>
                    <button className="fullscreen-inline-btn" onClick={async () => {
                      try {
                        const el = videoRef.current;
                        if (!el) return;
                        if (document.fullscreenElement) {
                          await (document.exitFullscreen ? document.exitFullscreen() : Promise.resolve());
                        } else if (el.requestFullscreen) {
                          await el.requestFullscreen();
                        }
                      } catch (e) { }
                    }} aria-label="Fullscreen">⛶</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Impact;
