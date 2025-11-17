import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import UpcomingEvents from './components/UpcomingEvents';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <UpcomingEvents />
      <About />
      <Testimonials />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
