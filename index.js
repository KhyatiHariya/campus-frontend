import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import ComplaintForm from './ComplaintForm';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const root = ReactDOM.createRoot(document.getElementById('root'));
/*root.render(
  <React.StrictMode>
    <ComplaintForm />
  </React.StrictMode>
);*/
/*root.render(
  <React.StrictMode>
    <LoginForm onLoginSuccess={(user) => console.log('Logged in as:', user)} />
  </React.StrictMode>
);*/
/*root.render(
  <React.StrictMode>
    <LoginForm onLoginSuccess={(user) => console.log('Logged in as:', user)} />
  </React.StrictMode>
);*/
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
