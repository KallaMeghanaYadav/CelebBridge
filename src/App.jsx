
import { useState } from 'react';

import Landing from './landing';
import Login from './login';
import SignUp from './signup';

import AdminLogin from './Admin/AdminLogin';
import AdminDashboard from './Admin/AdminDashboard';

function App() {
  const [page, setPage] = useState('home');

  // Admin Login
  if (page === 'admin-login') {
    return (
      <AdminLogin
        onBack={() => setPage('home')}
        onLogin={() => setPage('admin-dashboard')}
      />
    );
  }

  // Admin Dashboard
  if (page === 'admin-dashboard') {
    return (
      <AdminDashboard
        onNavigate={(nextPage) => setPage(nextPage)}
        onLogout={() => setPage('admin-login')}
      />
    );
  }

  // User Login
  if (page === 'login') {
    return (
      <Login
        onBack={() => setPage('home')}
        onSignUp={() => setPage('signup')}
      />
    );
  }

  // User SignUp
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
