import { useState } from 'react';
import Landing from './Landing';
import Login from './Login';

function App() {
  const [page, setPage] = useState('home');

  if (page === 'login') {
    return (
      <Login
        onBack={() => setPage('home')}
        onSignUp={() => setPage('signup')}
      />
    );
  }

  if (page === 'signup') {
    return (
      <SignUp
        onBack={() => setPage('login')}
      />
    );
  }

  return (
    <Landing onJoin={() => setPage('login')} />
  );
}

export default App;