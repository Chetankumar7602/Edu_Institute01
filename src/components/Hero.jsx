import './Hero.css';

function Hero() {
  const scrollToDonate = () => {
    const element = document.getElementById('donate');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        {/* <h1 className="hero-title">Empowering Tomorrow's Leaders</h1> */}
        <h1 className="hero-title" style={{
          color: "#fff", fontWeight: "600"
        }}>An institution shaping the leaders of tomorrow.</h1>
        <p className="hero-subtitle" style={{ color: "#fff" }}>Education for Every Child</p>
        <button className="hero-cta" onClick={scrollToDonate} style={{ color: "#fff" }}>
          Join Us in Empowering Children
        </button>
      </div>
      <div className="scroll-indicator">
        <span className="scroll-arrow">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v16m0 0l-4-4m4 4l4-4" />
          </svg>
        </span>


      </div>
    </section>
  );
}

export default Hero;
