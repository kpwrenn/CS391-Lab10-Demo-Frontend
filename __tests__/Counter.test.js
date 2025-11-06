import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from '@/components/Counter';

test('increments and resets the counter', async () => {
  const user = userEvent.setup();
  render(<Counter initial={1} />);

  const label = screen.getByText(/count is/i);
  const inc = screen.getByRole('button', { name: /increment/i });
  const reset = screen.getByRole('button', { name: /reset/i });

  expect(label).toHaveTextContent('Count is 1');

  await user.click(inc);
  await user.click(inc);
  expect(label).toHaveTextContent('Count is 3');

  await user.click(reset);
  expect(label).toHaveTextContent('Count is 1');
});
