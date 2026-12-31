import { render, screen } from '@testing-library/react';
import App from './App';

test('redirects / to the application table', () => {
  render(<App />);
  expect(window.location.pathname).toBe('/application');
  expect(screen.getByRole('table')).toBeInTheDocument();
});
