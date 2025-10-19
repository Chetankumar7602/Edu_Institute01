import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Impact from './components/Impact';
import Founder from './components/Founder';
import Donate from './components/Donate';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Impact />
        <Founder />
        <Donate />
      </main>
      <Footer />
    </div>
  );
}

export default App;
