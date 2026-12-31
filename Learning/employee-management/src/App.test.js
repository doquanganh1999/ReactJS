import { render, screen } from '@testing-library/react';
import App from './App';

test('renders employee management title', () => {
  render(<App />);
  expect(screen.getByText(/quản lý nhân viên/i)).toBeInTheDocument();
});
