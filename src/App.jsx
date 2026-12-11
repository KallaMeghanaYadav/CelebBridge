
import { useState } from 'react';

// User Pages
import Landing from './landing';
import Login from './login';
import SignUp from './signup';
import UserDashboard from './User/UserDashboard';
import ExploreCelebrities from './User/ExploreCelebrities';

// Admin Pages
import AdminLogin from './Admin/AdminLogin';
import AdminDashboard from './Admin/AdminDashboard';
import UserManagement from './Admin/UserManagement';

function App() {
  const [page, setPage] = useState('home');

  // Store selected celebrity for future profile and booking pages
  const [selectedCelebrity, setSelectedCelebrity] = useState(null);

  // 1. Admin Login Page
  if (page === 'admin-login') {
    return (
      <AdminLogin
        onBack={() => setPage('home')}
        onLogin={() => setPage('admin-dashboard')}
      />
    );
  }

  // 2. Admin Dashboard Page
  if (page === 'admin-dashboard') {
    return (
      <AdminDashboard
        onNavigate={(nextPage) => setPage(nextPage)}
        onLogout={() => setPage('admin-login')}
      />
    );
  }

  // 3. User Management Page
  if (page === 'user-management') {
    return (
      <UserManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }

  // 4. Explore Celebrities Page
  if (page === 'explore-celebrities') {
    return (
      <ExploreCelebrities
        onNavigate={(nextPage, celebrity) => {
          setSelectedCelebrity(celebrity || null);
          setPage(nextPage);
        }}
        onLogout={() => setPage('login')}
      />
    );
  }

  // 5. User Dashboard Page
  if (page === 'user-dashboard') {
    return (
      <UserDashboard
        onNavigate={(nextPage) => setPage(nextPage)}
        onLogout={() => setPage('login')}
      />
    );
  }

  // 6. User Login Page
  if (page === 'login') {
    return (
      <Login
        onBack={() => setPage('home')}
        onSignUp={() => setPage('signup')}
        onAdminLogin={() => setPage('admin-login')}
        onLogin={() => setPage('user-dashboard')}
      />
    );
  }

  // 7. User Signup Page
  if (page === 'signup') {
    return (
      <SignUp
        onBack={() => setPage('login')}
        onLogin={() => setPage('login')}
      />
    );
  }

  // 8. Landing Page
  return (
    <Landing
      onJoin={() => setPage('login')}
      onAdminLogin={() => setPage('admin-login')}
    />
  );
}

export default App;
