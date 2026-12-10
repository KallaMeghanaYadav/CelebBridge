
import { useState } from 'react';

import Landing from './landing';

import Login from './login';

import SignUp from './signup';

import AdminLogin from './Admin/AdminLogin';

function App() {

  const [page, setPage] = useState('home');

  // Admin Login Page
  if (page === 'admin-login') {
    return (
      <AdminLogin
        onBack={() => setPage('home')}
      />
    );
  }

  // Login Page
  if (page === 'login') {
    return (
      <Login
        onBack={() => setPage('home')}
        onSignUp={() => setPage('signup')}
      />
    );
  }

  // SignUp Page
  if (page === 'signup') {
    return (
      <SignUp
        onBack={() => setPage('login')}
        onLogin={() => setPage('login')}
      />
    );
  }

  // Landing Page
  return (
    <Landing
      onJoin={() => setPage('login')}
      onAdminLogin={() => setPage('admin-login')}
    />
  );

}

export default App;