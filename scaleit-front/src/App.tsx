import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Cta from './components/Cta';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-slate-50 min-h-screen relative selection:bg-blue-500 selection:text-white">
      {/* Background gradients */}
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Cta />
      <Footer />
    </div>
  );
}

export default App;
