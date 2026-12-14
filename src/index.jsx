import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// self-hosted fonts (latin subset only), bundled by Vite
import '@fontsource/titillium-web/latin-400.css';
import '@fontsource/titillium-web/latin-600.css';
import '@fontsource/titillium-web/latin-700.css';
import '@fontsource/titillium-web/latin-900.css';
import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-600.css';
import '@fontsource/fredoka/latin-700.css';
import '@fontsource/ubuntu-mono/latin-400.css';
import '@fontsource/vt323/latin-400.css';
import App from './App';
import registerServiceWorker from './classes/serviceWorker';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

registerServiceWorker();
