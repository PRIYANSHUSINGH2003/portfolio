import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the header with the site owner name', () => {
  render(<App />);
  const nameElements = screen.getAllByText(/Priyanshu Singh/i);
  expect(nameElements.length).toBeGreaterThan(0);
});
