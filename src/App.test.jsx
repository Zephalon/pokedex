import { act, fireEvent, render, screen, within } from '@testing-library/react';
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
  fireEvent.change(screen.getByRole('searchbox', { name: 'Pokémon suchen' }), { target: { value: 'glur' } });

  expect(screen.getAllByText('Glurak').length).toBeGreaterThan(0);
  expect(screen.queryByText('Bisasam')).toBeNull();
  expect(window.location.search).toBe('?q=glur');
});

test('reads the filter from the url and combines types', () => {
  window.history.replaceState(null, '', '/?typ=fire,flying&gen=1');
  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent('2 Pokémon gefunden.'); // Glurak and Lavados
  expect(screen.getByRole('button', { name: 'Feuer' })).toHaveAttribute('aria-pressed', 'true');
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

test('plays a round of the quiz', async () => {
  window.history.replaceState(null, '', '/#quiz');
  await act(async () => render(<App />));

  const quiz = screen.getByRole('dialog', { name: 'Quiz: Wer ist das?' });
  const options = within(quiz).getByRole('group', { name: 'Wer ist das?' });
  expect(within(options).getAllByRole('button')).toHaveLength(4);
  expect(screen.getByRole('button', { name: 'Weiter' })).toBeDisabled();

  fireEvent.click(within(options).getAllByRole('button')[0]);

  expect(within(quiz).getByRole('status')).toHaveTextContent(/Das ist .+\./);
  expect(options.querySelectorAll('.correct')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'Weiter' })).toBeEnabled();
});
