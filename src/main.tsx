import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvider } from './state/ThemeContext';
import { TournamentProvider } from './state/TournamentContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <TournamentProvider>
        <App />
      </TournamentProvider>
    </ThemeProvider>
  </StrictMode>,
);
