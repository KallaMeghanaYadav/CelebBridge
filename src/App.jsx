import { useState } from 'react';
import Landing from './Landing';
import Login from './Login';
import SignUp from './Signup';

function App() {
  const [page, setPage] = useState('home');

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
    />
  );
}

export default App;
