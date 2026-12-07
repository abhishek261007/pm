import {
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Design from './pages/Design';
import Cart from './pages/Cart';
import Listing from './pages/Listing';
import PrivacyPolicy from "./pages/Policy";
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import AppRedirect from './pages/AppRedirect';
import Downloads from './pages/Downloads';
import NotFound from './pages/NotFound';
import Contact from './pages/Contact';
import SEO from './components/SEO';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalog/:id" element={<Catalog />} />
      <Route path="/design/:id" element={<Design />} />
      <Route path="/cart" element={<><SEO title="My Order" url="/cart" noindex /><Cart /></>} />
      <Route path="/listing" element={<Listing />} />
      <Route path="/privacy" element={<><SEO title="Privacy Policy" url="/privacy" /><PrivacyPolicy /></>} />
      <Route path="/policy" element={<><SEO title="Privacy Policy" url="/privacy" /><PrivacyPolicy /></>} />
      <Route path="/wishlist" element={<><SEO title="Wishlist" url="/wishlist" noindex /><Wishlist /></>} />
      <Route path="/about" element={<About />} />
      <Route path="/app" element={<><SEO title="PM Jewellers App" url="/app" /><AppRedirect /></>} />
      <Route path="/downloads" element={<Downloads />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
