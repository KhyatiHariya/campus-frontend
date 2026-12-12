import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ComplaintForm from './ComplaintForm';

function App() {
  const [authScreen, setAuthScreen] = useState('login'); // 'login' | 'register'
  const [currentUser, setCurrentUser] = useState(null);

  // 1. If user is not logged in, show Login or Register
  if (!currentUser) {
    if (authScreen === 'register') {
      return (
        <RegisterForm
          onRegisterSuccess={() => setAuthScreen('login')}
          onSwitchToLogin={() => setAuthScreen('login')}
        />
      );
    }

    return (
      <LoginForm
        onLoginSuccess={(user) => setCurrentUser(user)}
        onSwitchToRegister={() => setAuthScreen('register')}
      />
    );
  }

  // 2. Once logged in, show the Complaint Form with the user's ID
  return (
    <div>
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.85rem 1.5rem',
          backgroundColor: '#111827',
          color: '#ffffff',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <span>
          Welcome, <strong>{currentUser.name}</strong> ({currentUser.role})
        </span>
        <button
          onClick={() => {
            setCurrentUser(null);
            setAuthScreen('login');
          }}
          style={{
            backgroundColor: '#ef4444',
            color: '#ffffff',
            border: 'none',
            padding: '0.45rem 0.9rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          Logout
        </button>
      </nav>

      <ComplaintForm currentUserId={currentUser.id} />
    </div>
  );
}

export default App;