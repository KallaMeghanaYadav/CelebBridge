
import { useState } from 'react';

// User Pages
import Landing from './landing';
import Login from './login';
import SignUp from './signup';
import UserDashboard from './User/UserDashboard';
import ExploreCelebrities from './User/ExploreCelebrities';
import CelebrityProfile from './User/CelebrityProfile';
import BookCelebrity from './User/BookCelebrity';
import MyBookings from './User/MyBooking';
import BookingConfirmation from './User/BookingConfirmation';
import UserProfile from './User/UserProfile';
import ContactHelp from './User/ContactHelp';

// Admin Pages
import AdminLogin from './Admin/AdminLogin';
import AdminDashboard from './Admin/AdminDashboard';
import UserManagement from './Admin/UserManagement';

function App() {
  const [page, setPage] = useState('home');
  const [selectedCelebrity, setSelectedCelebrity] = useState(null);

  // Booking States
  const [bookings, setBookings] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);

  // Handle Booking Submission
  const handleBookingSubmit = (details) => {
    const newBooking = {
      ...details,
      id: `CB-${Date.now()}`,
      status: 'Pending Review',
      submittedAt: new Date().toISOString()
    };

    setBookingDetails(newBooking);

    setBookings((previous) => [
      newBooking,
      ...previous
    ]);

    setPage('booking-confirmation');
  };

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

  // User Management
  if (page === 'user-management') {
    return (
      <UserManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }

  // User Dashboard
  if (page === 'user-dashboard') {
    return (
      <UserDashboard
        onNavigate={(nextPage, celebrity) => {
          if (celebrity) {
            setSelectedCelebrity(celebrity);
          }
          setPage(nextPage);
        }}
        onLogout={() => setPage('login')}
      />
    );
  }

  // Explore Celebrities
  if (page === 'explore-celebrities') {
    return (
      <ExploreCelebrities
        onNavigate={(nextPage, celebrity) => {
          if (celebrity) {
            setSelectedCelebrity(celebrity);
          }
          setPage(nextPage);
        }}
        onBack={() => setPage('user-dashboard')}
        onLogout={() => setPage('login')}
      />
    );
  }

  // Celebrity Profile
  if (
    page === 'celebrity-profile' ||
    page === 'celebrityProfile'
  ) {
    return (
      <CelebrityProfile
        celebrity={selectedCelebrity}
        onBack={() => setPage('explore-celebrities')}
        onBook={(celebrity) => {
          if (celebrity) {
            setSelectedCelebrity(celebrity);
          }
          setPage('book-celebrity');
        }}
      />
    );
  }

  // Book Celebrity
  if (
    page === 'book-celebrity' ||
    page === 'booking'
  ) {
    return (
      <BookCelebrity
        celebrity={selectedCelebrity}
        onBack={() => setPage('explore-celebrities')}
        onSubmitBooking={handleBookingSubmit}
      />
    );
  }

  // Booking Confirmation
  if (page === 'booking-confirmation') {
    return (
      <BookingConfirmation
        booking={bookingDetails}
        onExplore={() => setPage('explore-celebrities')}
        onDashboard={() => setPage('user-dashboard')}
      />
    );
  }

  // My Bookings
  if (page === 'my-bookings') {
    return (
      <MyBookings
        bookings={bookings}
        onBack={() => setPage('user-dashboard')}
        onExplore={() => setPage('explore-celebrities')}
      />
    );
  }

  // User Profile
  if (page === 'user-profile') {
    return (
      <UserProfile
        onBack={() => setPage('user-dashboard')}
        onLogout={() => setPage('login')}
      />
    );
  }

  // Contact and Help
  if (page === 'contact-help') {
    return (
      <ContactHelp
        onBack={() => setPage('user-dashboard')}
        onLogout={() => setPage('login')}
      />
    );
  }

  // User Login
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

  // User Signup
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
