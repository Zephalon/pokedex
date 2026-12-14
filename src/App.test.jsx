import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

test('renders the pokemon list', () => {
  render(<App />);
  expect(screen.getAllByText('Bisasam').length).toBeGreaterThan(0);
});

test('filters the list by name', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Suche' }));
  fireEvent.change(screen.getByRole('searchbox', { name: 'Pokémon suchen' }), { target: { value: 'glur' } });

  expect(screen.getAllByText('Glurak').length).toBeGreaterThan(0);
  expect(screen.queryByText('Bisasam')).toBeNull();
});

test('opens a card with tabs and named neighbours', async () => {
  window.history.replaceState(null, '', '/#charizard');
  await act(async () => render(<App />));

  expect(screen.getByRole('dialog', { name: 'Glurak' })).toBeInTheDocument();
  expect(screen.getAllByRole('tab').map(tab => tab.textContent)).toEqual(['Info', 'Entwicklung', 'Werte', 'Schwächen']);
  expect(screen.getByRole('button', { name: 'Vorheriges Pokémon: Glutexo' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Nächstes Pokémon: Schiggy' })).toBeInTheDocument();
  expect(screen.getByText('Sehr gefährlich')).toBeInTheDocument();
});
