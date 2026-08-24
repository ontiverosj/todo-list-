import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows the welcome screen first', () => {
  render(<App />);
  expect(
    screen.getByText(/Join the AI Business Acquisition Community/i)
  ).toBeInTheDocument();
});

test('walks from the welcome screen into the first question', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  expect(screen.getByText('Name')).toBeInTheDocument();
  expect(screen.getByText('First name')).toBeInTheDocument();
});

test('blocks an empty required question', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  fireEvent.click(screen.getByRole('button', { name: 'OK' }));
  expect(screen.getByText(/Please enter your first name/i)).toBeInTheDocument();
});

test('rejects a malformed email address', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  fireEvent.change(screen.getByLabelText(/First name/i), { target: { value: 'Ada' } });
  fireEvent.change(screen.getByLabelText(/Last name/i), { target: { value: 'Lovelace' } });
  fireEvent.click(screen.getByRole('button', { name: 'OK' }));

  fireEvent.change(screen.getByPlaceholderText('name@example.com'), {
    target: { value: 'not-an-email' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'OK' }));
  expect(screen.getByText(/doesn't look right/i)).toBeInTheDocument();
});
