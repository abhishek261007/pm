import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import api from '../services/api';
import { imageUrl } from '../utils/imageUrl';
import Hero from '../components/home/Hero';
import LuxeFooter from '../components/home/LuxeFooter';
import TabBar from '../components/TabBar';
import SEO from '../components/SEO';
import '../styles/home.css';
import '../styles/home-editorial.css';

export default function Home() {
  const [catalogs, setCatalogs] = useState([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    api.get('/public/catalogs')
      .then(({ data }) => {
        if (active && Array.isArray(data)) setCatalogs(data);
      })
      .catch(() => { /* The catalogue link remains available if the API is down. */ });
    return () => { active = false; };
  }, []);

  return (
    <>
      <SEO
        title="Silver Jewellery Collections in Ahmedabad"
        description="Explore silver jewellery collections from PM Jewellers in Manekchowk, Ahmedabad. Browse designs, find a collection you love, and contact us about your order."
        url="/"
        type="website"
      />
      <div className="home-root editorial-home">
        <Hero />

        <main>
          <section className="editorial-intro" aria-label="Our approach">
            <span className="editorial-section-number">01 / The collection</span>
            <p>For celebrations, for traditions, <em>for you.</em></p>
            <span className="editorial-intro-detail">A considered collection of silver jewellery, ready to discover.</span>
          </section>

          <section className="editorial-collections" aria-labelledby="collections-heading">
            <div className="editorial-section-heading">
              <div>
                <span className="editorial-section-number">02 / Explore</span>
                <h2 id="collections-heading">Our <em>collections</em></h2>
                <p>Find the details that feel like yours.</p>
              </div>
              <Link to="/listing" className="editorial-view-all">View all collections <span aria-hidden="true">↗</span></Link>
            </div>

            {catalogs.length > 0 ? (
              <div className="editorial-collection-grid">
                {catalogs.slice(0, 6).map((catalog, index) => (
                  <motion.div
                    key={catalog._id}
                    className="editorial-collection-card"
                    whileHover={reduceMotion ? undefined : { y: -5 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Link to={`/catalog/${catalog._id}`} state={{ catalogName: catalog.name }}>
                      <div className="editorial-collection-image">
                        {catalog.heroImageUrl && (
                          <img
                            src={imageUrl(catalog.heroImageUrl)}
                            alt={`${catalog.name} silver jewellery collection`}
                            width="480"
                            height="600"
                            loading="lazy"
                          />
                        )}
                        <span className="editorial-card-index">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <div className="editorial-card-footer">
                        <span>{catalog.name}</span>
                        <span className="editorial-card-arrow" aria-hidden="true">↗</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="editorial-collection-empty">
                <p>Explore the full range of PM Jewellers collections.</p>
                <Link to="/listing">Browse collections <span aria-hidden="true">↗</span></Link>
              </div>
            )}
            <Link to="/listing" className="editorial-mobile-all">View all collections <span aria-hidden="true">↗</span></Link>
          </section>

          <section className="editorial-story" aria-labelledby="story-heading">
            <div className="editorial-story-image">
              <img src="/reels/opt/hero.webp" alt="Silver ornaments displayed together" width="400" height="711" loading="lazy" />
            </div>
            <div className="editorial-story-copy">
              <span className="editorial-section-number">03 / PM Jewellers</span>
              <h2 id="story-heading">Rooted in <em>Manekchowk.</em></h2>
              <p>Our home is in Ahmedabad’s historic jewellery district. From a striking
                statement piece to the smallest finishing detail, discover a collection
                designed to be explored at your own pace.</p>
              <Link to="/about" className="editorial-story-link">Meet PM Jewellers <span aria-hidden="true">→</span></Link>
            </div>
          </section>

          <section className="editorial-contact" aria-labelledby="contact-heading">
            <span className="editorial-section-number">04 / Let’s talk</span>
            <h2 id="contact-heading">Found something <em>you love?</em></h2>
            <p>Ask us about a design, availability, or placing an order.</p>
            <Link to="/contact" className="editorial-button">Get in touch <span aria-hidden="true">↗</span></Link>
          </section>
        </main>
        <LuxeFooter />
      </div>
      <TabBar />
    </>
  );
}
