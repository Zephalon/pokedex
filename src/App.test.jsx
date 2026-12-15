import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { getStarredIds, setStarred } from './classes/pokemonData';

afterEach(() => {
  window.history.replaceState(null, '', '/');
  // the store keeps its state in memory: empty it through its own interface
  getStarredIds().forEach(id => setStarred(id, false));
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

test('offers the quizzes and opens the chosen one', async () => {
  window.history.replaceState(null, '', '/#quiz');
  await act(async () => render(<App />));

  const menu = screen.getByRole('dialog', { name: 'Quiz' });
  expect(within(menu).getAllByRole('listitem').map(item => item.querySelector('.title').textContent)).toEqual(['Wer ist das?', 'Welcher Typ?', 'Wer hat mehr?', 'Typen-Duell']);

  await act(async () => {
    fireEvent.click(within(menu).getByRole('button', { name: /Typen-Duell/ }));
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

  expect(window.location.hash).toBe('#quiz/typen-duell');
  expect(screen.getByRole('dialog', { name: 'Quiz: Typen-Duell' })).toBeInTheDocument();
});

// plays the first round of a quiz and returns its dialog
async function playRound(mode, title, option_count) {
  window.history.replaceState(null, '', '/#quiz/' + mode);
  await act(async () => render(<App />));

  const quiz = await screen.findByRole('dialog', { name: 'Quiz: ' + title });
  const options = within(quiz).getByRole('group', { name: title });
  expect(within(options).getAllByRole('button')).toHaveLength(option_count);
  expect(screen.getByRole('button', { name: 'Weiter' })).toBeDisabled();

  fireEvent.click(within(options).getAllByRole('button')[0]);

  expect(options.querySelectorAll('.correct')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'Weiter' })).toBeEnabled();
  return quiz;
}

test('plays a round of "Wer ist das?"', async () => {
  const quiz = await playRound('wer-ist-das', 'Wer ist das?', 4);
  expect(within(quiz).getByRole('status')).toHaveTextContent(/Das ist .+\./);
});

test('ends a run of "Wer ist das?" with its result and starts the next one', async () => {
  window.localStorage.clear();
  const quiz = await playRound('wer-ist-das', 'Wer ist das?', 4);
  expect(within(quiz).getByLabelText('Frage 1 von 10')).toBeInTheDocument();

  for (let round = 2; round <= 10; round++) {
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    fireEvent.click(within(screen.getByRole('group', { name: 'Wer ist das?' })).getAllByRole('button')[0]);
  }
  fireEvent.click(screen.getByRole('button', { name: 'Auswertung' }));

  const result = screen.getByRole('dialog', { name: 'Quiz: Wer ist das?' });
  expect(within(result).getByText(/von 10 richtig/)).toBeInTheDocument();
  expect(within(result).getByRole('img', { name: /von 3 Sternen/ })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Nochmal spielen' }));
  expect(within(screen.getByRole('dialog')).getByLabelText('Frage 1 von 10')).toBeInTheDocument();
});

test('plays a round of "Welcher Typ?"', async () => {
  const quiz = await playRound('welcher-typ', 'Welcher Typ?', 4);
  expect(within(quiz).getByRole('status')).toHaveTextContent(/ hat den Typ .+\./);
});

test('plays a round of "Typen-Duell" and shows how hard every attack hits', async () => {
  const quiz = await playRound('typen-duell', 'Typen-Duell', 4);
  expect(within(quiz).getByRole('status')).toHaveTextContent(/(ist sehr effektiv \(×[24]\)|wirkt gar nicht \(×0\))\./);
  expect(quiz.querySelectorAll('.quiz-options .value')).toHaveLength(4);
});

test('plays a round of "Wer hat mehr?" once the values are loaded', async () => {
  const values = Object.fromEntries(Array.from({ length: 1025 }, (_, index) => [index + 1, Array(8).fill(index + 1)]));
  const fields = ['height', 'weight', 'hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => ({ fields, values }) })));

  const quiz = await playRound('wer-hat-mehr', 'Wer hat mehr?', 2);
  expect(within(quiz).getByRole('status')).toHaveTextContent(/(Richtig!|Leider nein\.) .+ (ist|hat mehr) .+\./);
  vi.unstubAllGlobals();
});

test('takes over favorites from a transfer link and shows them', async () => {
  window.history.replaceState(null, '', '/?favoriten=6.p');
  await act(async () => render(<App />));

  const dialog = screen.getByRole('dialog', { name: 'Favoriten übernehmen' });
  expect(within(dialog).getByRole('status')).toHaveTextContent('Alle sind neu für dich.');
  // the link does not stay in the address
  expect(window.location.search).toBe('');

  act(() => setStarred(6, true));
  expect(within(dialog).getByRole('status')).toHaveTextContent('1 neue, 1 hast du schon');
  fireEvent.click(within(dialog).getByRole('button', { name: 'Übernehmen' }));

  expect(screen.queryByRole('dialog')).toBeNull();
  expect(JSON.parse(window.localStorage.getItem('pokemon-data'))[25].starred).toBe(true);
  expect(window.location.search).toBe('?fav=1');
  expect(screen.getByRole('status')).toHaveTextContent('2 Pokémon gefunden.');
});

test('offers the favorites for another device', async () => {
  setStarred(6, true);
  window.history.replaceState(null, '', '/?fav=1');
  await act(async () => render(<App />));

  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Auf anderes Gerät übertragen' })));

  const dialog = await screen.findByRole('dialog', { name: 'Favoriten übertragen' });
  expect(within(dialog).getByRole('img', { name: /QR-Code/ })).toBeInTheDocument();
  expect(within(dialog).getAllByRole('img').map(img => img.getAttribute('aria-label') ?? img.alt)).toEqual([expect.stringMatching(/QR-Code/), 'Glurak']);
});
