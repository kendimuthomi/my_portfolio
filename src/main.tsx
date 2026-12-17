import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './PortfolioApp';
import './portfolio.css';

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>);
