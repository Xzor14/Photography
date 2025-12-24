import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Hanya satu kali panggil ReactDOM.render
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

// Panggil reportWebVitals hanya jika di production (opsional)
if (process.env.NODE_ENV === 'production') {
  reportWebVitals();
}
