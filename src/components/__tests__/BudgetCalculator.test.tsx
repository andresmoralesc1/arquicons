import { render, screen } from '@testing-library/react';
import BudgetCalculator from '../../components/BudgetCalculator';

test('renders BudgetCalculator component', () => {
  render(<BudgetCalculator />);
  const heading = screen.getByRole('heading');
  expect(heading).toBeInTheDocument();
});
