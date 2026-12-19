// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders BlockNFTMesh title', () => {
    render(<App />);
    const titleElement = screen.getByText(/BlockNFTMesh/i);
    expect(titleElement).toBeInTheDocument();
});
