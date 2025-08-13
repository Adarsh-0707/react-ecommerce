import logo from "./logo.svg";
import "./App.css";
import Navigation from "./components/navigation/Navigation";
import Footer from "./components/footer/Footer";
import { Route, Routes } from "react-router-dom";
import Home from "./components/home/Home";
import Contact from "./components/contact/Contact";
import About from "./components/about/About";
import Cart from "./components/cart/Cart";

function App() {
  return (
    <div className="App">
      <header className="App-header p-3 bg-dark">
        <Navigation />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
         
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart/" element={<Cart />} />
        </Routes>
      </main>

      <footer className="bg-black text-primary p-2 fs-1">
        <Footer />
      </footer>
    </div>
  );
}

export default App;
