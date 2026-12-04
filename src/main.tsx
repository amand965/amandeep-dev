import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initTheatreStudio } from './scene/TheatreSetup';
import { App } from './App';
import './index.css';

if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('studio')) {
  void initTheatreStudio();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
