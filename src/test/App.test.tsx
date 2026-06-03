import { render, screen } from '@testing-library/react';
import { describe, expect, it, beforeEach } from 'vitest';
import App from '../App';
import { ThemeProvider } from '../state/ThemeContext';
import { TournamentProvider } from '../state/TournamentContext';

describe('App smoke', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renderiza o ecrã inicial sem torneio', () => {
    render(
      <ThemeProvider>
        <TournamentProvider>
          <App />
        </TournamentProvider>
      </ThemeProvider>,
    );
    expect(screen.getByText(/Criar novo torneio/i)).toBeInTheDocument();
  });
});
