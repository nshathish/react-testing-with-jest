import { render, screen } from '@testing-library/react';

import Counter from './Counter.tsx';

describe('Counter', () => {
  describe('when the component is rendered', () => {
    it('should display the counter title', () => {
      render(<Counter />);
      const title = screen.getByText('Counter');
      expect(title).toBeInTheDocument();
    });
  });
});
