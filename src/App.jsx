
import { useState } from 'react';

// =================================
// USER PAGE IMPORTS
// =================================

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
import UserSettings from './User/UserSettings';
import Notifications from './User/Notification';

// =================================
// ADMIN PAGE IMPORTS
// =================================

import AdminLogin from './Admin/AdminLogin';
import AdminDashboard from './Admin/AdminDashboard';
import UserManagement from './Admin/UserManagement';
import CelebrityManagement from './Admin/CelebrityManagement';

function App() {
  const [page, setPage] = useState('home');
  const [selectedCelebrity, setSelectedCelebrity] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const [userProfile, setUserProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    profileImage: '',
    createdAt: new Date().toISOString()
  });

  const addNotification = ({
    title,
    message,
    category = 'Bookings',
    type = 'booking'
  }) => {
    const newNotification = {
      id: `NOTIF-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      message,
      category,
      type,
      date: new Date().toISOString(),
      read: false
    };

    setNotifications(prev => [newNotification, ...prev]);
  };

  const handleBookingSubmit = (details) => {
    const newBooking = {
      ...details,
      id: `CB-${Date.now()}`,
      status: 'Pending Review',
      submittedAt: new Date().toISOString()
    };

    setBookingDetails(newBooking);
    setBookings(prev => [newBooking, ...prev]);

    addNotification({
      title: 'Booking Request Submitted',
      message: `Your booking request for ${newBooking.celebrity?.name || 'the selected celebrity'} has been submitted successfully. Await administrator review.`,
      category: 'Bookings',
      type: 'booking'
    });

    setPage('booking-confirmation');
  };

  const handleCancelBooking = (bookingId) => {
    const selectedBooking = bookings.find(b => b.id === bookingId);

    if (
      !selectedBooking ||
      ['Cancelled', 'Confirmed'].includes(selectedBooking.status)
    ) return;

    setBookings(prev =>
      prev.map(b =>
        b.id === bookingId ? { ...b, status: 'Cancelled' } : b
      )
    );

    setBookingDetails(prev =>
      prev?.id === bookingId ? { ...prev, status: 'Cancelled' } : prev
    );

    addNotification({
      title: 'Booking Cancelled',
      message: `Your booking for ${selectedBooking.celebrity?.name || 'the selected celebrity'} has been cancelled successfully.`,
      category: 'Bookings',
      type: 'cancelled'
    });
  };

  const handleMarkRead = (id) => {
    setNotifications(prev =>
      prev.map(item => item.id === id ? { ...item, read: true } : item)
    );
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(item => ({ ...item, read: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotifications(prev => prev.filter(item => item.id !== id));
  };

  const handleClearAllNotifications = () => setNotifications([]);

  // =================================
  // ADMIN PAGES
  // =================================

  if (page === 'admin-login') {
    return (
      <AdminLogin
        onBack={() => setPage('home')}
        onLogin={() => setPage('admin-dashboard')}
      />
    );
  }

  if (page === 'admin-dashboard') {
    return (
      <AdminDashboard
        onNavigate={setPage}
        onLogout={() => setPage('admin-login')}
      />
    );
  }

  if (page === 'user-management') {
    return (
      <UserManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }

  // Celebrity Management Page
  if (page === 'celebrity-management') {
    return (
      <CelebrityManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }

  // =================================
  // USER PAGES
  // =================================

  if (page === 'user-dashboard') {
    return (
      <UserDashboard
        onNavigate={(nextPage, celebrity) => {
          if (celebrity) setSelectedCelebrity(celebrity);
          setPage(nextPage);
        }}
        onLogout={() => setPage('login')}
      />
    );
  }

  if (page === 'explore-celebrities') {
    return (
      <ExploreCelebrities
        onNavigate={(nextPage, celebrity) => {
          if (celebrity) setSelectedCelebrity(celebrity);
          setPage(nextPage);
        }}
        onBack={() => setPage('user-dashboard')}
        onLogout={() => setPage('login')}
      />
    );
  }

  if (page === 'celebrity-profile' || page === 'celebrityProfile') {
    return (
      <CelebrityProfile
        celebrity={selectedCelebrity}
        onBack={() => setPage('explore-celebrities')}
        onBook={(celebrity) => {
          if (celebrity) setSelectedCelebrity(celebrity);
          setPage('book-celebrity');
        }}
      />
    );
  }

  if (page === 'book-celebrity' || page === 'booking') {
    return (
      <BookCelebrity
        celebrity={selectedCelebrity}
        onBack={() => setPage('explore-celebrities')}
        onSubmitBooking={handleBookingSubmit}
      />
    );
  }

  if (page === 'booking-confirmation') {
    return (
      <BookingConfirmation
        booking={bookingDetails}
        onExplore={() => setPage('explore-celebrities')}
        onDashboard={() => setPage('user-dashboard')}
        onMyBookings={() => setPage('my-bookings')}
      />
    );
  }

  if (page === 'my-bookings') {
    return (
      <MyBookings
        bookings={bookings}
        onBack={() => setPage('user-dashboard')}
        onExplore={() => setPage('explore-celebrities')}
        onProfile={() => setPage('user-profile')}
        onCancelBooking={handleCancelBooking}
      />
    );
  }

  if (page === 'user-profile') {
    return (
      <UserProfile
        user={userProfile}
        onBack={() => setPage('user-dashboard')}
        onSave={setUserProfile}
        onLogout={() => setPage('login')}
      />
    );
  }

  if (page === 'notifications') {
    return (
      <Notifications
        notifications={notifications}
        onBack={() => setPage('user-dashboard')}
        onMarkRead={handleMarkRead}
        onMarkAllRead={handleMarkAllRead}
        onDelete={handleDeleteNotification}
        onClearAll={handleClearAllNotifications}
      />
    );
  }

  if (page === 'contact-help') {
    return (
      <ContactHelp
        onBack={() => setPage('user-dashboard')}
        onLogout={() => setPage('login')}
      />
    );
  }

  if (page === 'user-settings') {
    return (
      <UserSettings
        onBack={() => setPage('user-dashboard')}
        onLogout={() => setPage('login')}
      />
    );
  }

  // =================================
  // LOGIN AND SIGNUP
  // =================================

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

  if (page === 'signup') {
    return (
      <SignUp
        onBack={() => setPage('login')}
        onLogin={() => setPage('login')}
      />
    );
  }

  return (
    <Landing
      onJoin={() => setPage('login')}
      onAdminLogin={() => setPage('admin-login')}
    />
  );
}

export default App;
