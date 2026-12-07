import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import './styles/luxury.css';
import { registerSW } from 'virtual:pwa-register';

import { AppContextProvider } from './context/AppContextProvider';

registerSW({ immediate: true });

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </BrowserRouter>
);
