import { createContext, StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';

import Header from './Components/Header/index.jsx';
import StudentsDashboard from './Components/Students/index.jsx';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import Router from '../Router.jsx';
export const ContextAdd = createContext(null);

createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <App></App>
    </BrowserRouter>
  </>
);
