import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { SoundProvider } from './sound/SoundProvider';

import './styles/global.css';
import './styles/chrome.css';
import './styles/royal.css';
import './styles/navbar.css';
import './styles/gearmenu.css';
import './styles/home.css';
import './styles/about.css';
import './styles/portfolio.css';
import './styles/contact.css';
import './styles/footer.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SoundProvider>
      <App />
    </SoundProvider>
  </StrictMode>,
);
