import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Credibility from './components/Credibility';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Credibility />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
