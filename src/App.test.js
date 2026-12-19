// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTMultiSig title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTMultiSig/i);
    expect(titleElement).toBeInTheDocument();
});
