import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion ? false : { opacity: 0, y: 20 };

  return (
    <>
      <header className="editorial-header">
        <Link to="/" className="editorial-brand" aria-label="PM Jewellers home">
          <img src="/logo.png" alt="PM Jewellers" width="160" height="112" />
        </Link>
        <nav className="editorial-nav" aria-label="Main navigation">
          <Link to="/listing">Collections</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact" className="editorial-nav-contact">Get in touch <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <section className="editorial-hero" aria-labelledby="home-heading">
        <div className="editorial-hero-copy">
          <motion.p className="editorial-eyebrow" initial={entrance} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            PM Jewellers <span aria-hidden="true">✦</span> Manekchowk, Ahmedabad
          </motion.p>
          <motion.h1 id="home-heading" initial={entrance} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}>
            Silver with a <em>story</em> to tell.
          </motion.h1>
          <motion.p className="editorial-hero-intro" initial={entrance} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }}>
            Discover jewellery made for the moments that stay with you. Explore our
            collections of silver ornaments from the heart of Ahmedabad.
          </motion.p>
          <motion.div className="editorial-hero-actions" initial={entrance} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}>
            <Link to="/listing" className="editorial-button">Explore collections <span aria-hidden="true">↗</span></Link>
            <Link to="/about" className="editorial-text-link">Discover our story <span aria-hidden="true">→</span></Link>
          </motion.div>
          <span className="editorial-hero-note">Silver jewellery · Ahmedabad</span>
        </div>
        <div className="editorial-hero-visual">
          <img
            src="/reels/opt/PM%20ORNA%20DEC%20REEL%202.webp"
            alt="Detailed silver jewellery from the PM Jewellers collection"
            fetchPriority="high"
            width="400"
            height="711"
          />
          <span className="editorial-image-label">The art of adornment <span aria-hidden="true">✦</span></span>
        </div>
      </section>
    </>
  );
}
