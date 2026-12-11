import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the pokemon list', () => {
  render(<App />);
  expect(screen.getAllByText('Bisasam').length).toBeGreaterThan(0);
});
