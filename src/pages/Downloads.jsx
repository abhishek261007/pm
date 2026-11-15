import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import TabBar from '../components/TabBar';
import OrderIcon from '../components/OrderIcon';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.abhishek261007.pmj';
const PLAY_STORE_MARKET = 'market://details?id=com.abhishek261007.pmj';
const APP_STORE_URL = 'https://apps.apple.com/in/app/pm-jewellers-silver/id6827489040';

const styles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .downloads-root {
    min-height: 100vh;
    background: #FAF6EC;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-weight: 300;
    color: #2C1810;
    -webkit-font-smoothing: antialiased;
  }

  .header-block {
    background: linear-gradient(135deg, #3D0A20 0%, #7A1E3F 55%, #A67C2E 135%);
    padding: calc(16px + env(safe-area-inset-top, 36px)) 16px 16px;
    border-bottom-left-radius: 28px;
    border-bottom-right-radius: 28px;
    box-shadow: 0 10px 30px rgba(139, 26, 74, 0.25);
    border-bottom: 1px solid rgba(201, 162, 39, 0.4);
  }

  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }

  .header-titles { flex: 1; overflow: hidden; }

  .header-eyebrow {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 3px;
    color: rgba(255,255,255,0.85);
    margin-bottom: 2px;
    text-transform: uppercase;
  }

  .header-title {
    font-size: 28px;
    font-weight: 200;
    color: #FFFFFF;
    letter-spacing: -0.5px;
    line-height: 30px;
  }

  .header-cart-btn {
    width: 64px; height: 64px;
    border-radius: 14px;
    background: rgba(255,255,255,0.15);
    border: none;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    text-decoration: none;
    flex-shrink: 0;
    transition: background 0.2s ease;
  }
  .header-cart-btn:hover { background: rgba(255,255,255,0.22); }
  .header-cart-label {
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.95);
    line-height: 1;
  }

  .page-body {
    padding: 24px 16px 90px;
    max-width: 600px;
    margin: 0 auto;
    text-align: center;
  }

  .app-icon {
    width: 96px;
    height: 96px;
    border-radius: 22px;
    box-shadow: 0 6px 20px rgba(44, 24, 16, 0.18);
    margin: 8px auto 16px;
    display: block;
  }

  .app-name {
    font-size: 1.6rem;
    font-weight: 200;
    color: #2C1810;
    margin-bottom: 4px;
  }

  .app-tagline {
    font-size: 0.9rem;
    color: #6E5A4E;
    margin-bottom: 24px;
  }

  .store-btn {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    max-width: 340px;
    margin: 0 auto 14px;
    padding: 14px 20px;
    background: #2C1810;
    color: #FAF6EC;
    border: none;
    border-radius: 14px;
    text-decoration: none;
    cursor: pointer;
    transition: transform 0.15s ease, opacity 0.15s ease;
    text-align: left;
  }
  .store-btn:hover { transform: translateY(-2px); opacity: 0.92; }
  .store-btn:active { transform: translateY(0); }

  .store-btn-icon { font-size: 28px; line-height: 1; }
  .store-btn-small { font-size: 10px; letter-spacing: 1px; text-transform: uppercase; opacity: 0.75; display: block; }
  .store-btn-big { font-size: 1.05rem; font-weight: 500; display: block; }

  .store-btn.secondary {
    background: #FFFFFF;
    color: #2C1810;
    border: 1px solid #EDE6DD;
    box-shadow: 0 6px 20px rgba(44, 24, 16, 0.08);
  }

  .qr-card {
    background: #FFFFFF;
    border: 1px solid #EDE6DD;
    border-radius: 20px;
    padding: 20px;
    box-shadow: 0 6px 20px rgba(44, 24, 16, 0.08);
    margin-top: 28px;
    display: inline-block;
  }
  .qr-card img { width: 160px; height: 160px; display: block; margin: 0 auto 10px; }
  .qr-caption { font-size: 0.8rem; color: #6E5A4E; }

  .redirect-note {
    font-size: 0.8rem;
    color: #A67C2E;
    margin-bottom: 18px;
    min-height: 1.2em;
  }
`;

function detectOS() {
  const ua = navigator.userAgent || navigator.vendor || '';
  if (/android/i.test(ua)) return 'android';
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
}

export default function Downloads() {
  const [os, setOs] = useState('desktop');
  const [note, setNote] = useState('');

  useEffect(() => {
    const detected = detectOS();
    setOs(detected);

    if (detected === 'android') {
      setNote('Opening the Play Store…');
      window.location.replace(PLAY_STORE_MARKET);
      const t = setTimeout(() => window.location.replace(PLAY_STORE_URL), 1500);
      return () => clearTimeout(t);
    }
    if (detected === 'ios') {
      setNote('Opening the App Store…');
      window.location.replace(APP_STORE_URL);
      return;
    }
    setNote('');
  }, []);

  return (
    <>
      <SEO
        title="Download the PM Jewellers App — Android & iOS"
        description="Download the PM Jewellers app for Android and iOS. Browse wholesale silver jewellery, place orders and track them on the go."
        keywords="PM Jewellers app, PMJ app download, silver jewellery app, wholesale jewellery app Ahmedabad"
        url="/downloads"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          "name": "PM Jewellers",
          "operatingSystem": "Android, iOS",
          "applicationCategory": "ShoppingApplication",
          "url": "https://pmjewellers.com/downloads",
          "installUrl": [PLAY_STORE_URL, APP_STORE_URL]
        }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Downloads', url: '/downloads' }
        ]}
      />
      <style>{styles}</style>
      {os !== 'desktop' ? (
        <div className="downloads-root" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#000', color: '#fff' }}>
          <p>{note || 'Redirecting…'}</p>
        </div>
      ) : (
      <div className="downloads-root">
        {/* Header */}
        <div className="header-block">
          <div className="header-inner">
            <div className="header-titles">
              <p className="header-eyebrow">Get the app</p>
              <h1 className="header-title">Downloads</h1>
            </div>
            <Link className="header-cart-btn" to="/cart">
              <OrderIcon />
              <span className="header-cart-label">My Order</span>
            </Link>
          </div>
        </div>

        {/* Page Body */}
        <div className="page-body">
          <img className="app-icon" src="/logo.png" alt="PM Jewellers app icon" />
          <h2 className="app-name">PM Jewellers</h2>
          <p className="app-tagline">Wholesale silver jewellery, right in your pocket.</p>
          <p className="redirect-note">{note}</p>

          <a className="store-btn" href={PLAY_STORE_URL} rel="noopener noreferrer">
            <span className="store-btn-icon">▶</span>
            <span>
              <span className="store-btn-small">Get it on</span>
              <span className="store-btn-big">Google Play</span>
            </span>
          </a>

          <a className="store-btn secondary" href={APP_STORE_URL} rel="noopener noreferrer">
            <span className="store-btn-icon"></span>
            <span>
              <span className="store-btn-small">Download on the</span>
              <span className="store-btn-big">App Store</span>
            </span>
          </a>

          <div className="qr-card">
            <img src="/pmj_app_qrcode.png" alt="QR code to download the PM Jewellers app" />
            <p className="qr-caption">Scan to download on your phone</p>
          </div>
        </div>

        {/* Tab Bar */}
        <TabBar />
      </div>
      )}
    </>
  );
}
