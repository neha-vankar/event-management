import Navbar from "./components/Navbar";
import Event from "./components/Event";
import Eventcard from "./components/Eventcard";
import About from "./components/About";
import Services from "./components/Services";
import UpcomingEvents from "./components/Upcomingevent";
import Featurework from "./components/Featurework";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";




function App() {
  return (
    <>
     <Navbar />
     <Event/>
     <Eventcard/>
     <About />
     <Services / >
     <UpcomingEvents/>
     <Featurework/>
     <Testimonials/>
     <Footer/>
    </>  
  );
}

export default App;