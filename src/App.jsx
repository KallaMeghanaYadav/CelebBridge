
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


function App() {

  // =================================
  // MAIN NAVIGATION
  // =================================

  const [page, setPage] = useState('home');

  const [selectedCelebrity, setSelectedCelebrity] = useState(null);


  // =================================
  // BOOKING STATES
  // =================================

  const [bookings, setBookings] = useState([]);

  const [bookingDetails, setBookingDetails] = useState(null);


  // =================================
  // USER PROFILE STATE
  // =================================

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


  // =================================
  // NOTIFICATION STATE
  // =================================

  const [notifications, setNotifications] = useState([]);


  // =================================
  // ADD NOTIFICATION FUNCTION
  // =================================

  const addNotification = ({
    title,
    message,
    category = 'Bookings',
    type = 'booking'
  }) => {

    const newNotification = {
      id: `NOTIF-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}`,

      title,
      message,
      category,
      type,
      date: new Date().toISOString(),
      read: false
    };

    setNotifications((previous) => [
      newNotification,
      ...previous
    ]);

  };


  // =================================
  // HANDLE BOOKING SUBMISSION
  // =================================

  const handleBookingSubmit = (details) => {

    const newBooking = {
      ...details,

      id: `CB-${Date.now()}`,

      status: 'Pending Review',

      submittedAt: new Date().toISOString()
    };

    // Save booking details
    setBookingDetails(newBooking);

    // Add booking to booking list
    setBookings((previous) => [
      newBooking,
      ...previous
    ]);

    // Generate booking notification
    addNotification({
      title: 'Booking Request Submitted',

      message: `Your booking request for ${
        newBooking.celebrity?.name || 'the selected celebrity'
      } has been submitted successfully. Await administrator review.`,

      category: 'Bookings',

      type: 'booking'
    });

    // Navigate to confirmation page
    setPage('booking-confirmation');

  };


  // =================================
  // HANDLE BOOKING CANCELLATION
  // =================================

  const handleCancelBooking = (bookingId) => {

    const selectedBooking = bookings.find(
      (booking) => booking.id === bookingId
    );

    // Check whether booking exists and is cancellable
    if (
      !selectedBooking ||
      selectedBooking.status === 'Cancelled' ||
      selectedBooking.status === 'Confirmed'
    ) {
      return;
    }

    // Update booking status
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === bookingId
          ? {
              ...booking,
              status: 'Cancelled'
            }
          : booking
      )
    );

    // Update confirmation details if necessary
    setBookingDetails((previous) =>
      previous?.id === bookingId
        ? {
            ...previous,
            status: 'Cancelled'
          }
        : previous
    );

    // Generate cancellation notification
    addNotification({
      title: 'Booking Cancelled',

      message: `Your booking for ${
        selectedBooking.celebrity?.name || 'the selected celebrity'
      } has been cancelled successfully.`,

      category: 'Bookings',

      type: 'cancelled'
    });

  };


  // =================================
  // MARK SINGLE NOTIFICATION AS READ
  // =================================

  const handleMarkRead = (notificationId) => {

    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notificationId
          ? {
              ...item,
              read: true
            }
          : item
      )
    );

  };


  // =================================
  // MARK ALL NOTIFICATIONS AS READ
  // =================================

  const handleMarkAllRead = () => {

    setNotifications((previous) =>
      previous.map((item) => ({
        ...item,
        read: true
      }))
    );

  };


  // =================================
  // DELETE SINGLE NOTIFICATION
  // =================================

  const handleDeleteNotification = (notificationId) => {

    setNotifications((previous) =>
      previous.filter(
        (item) => item.id !== notificationId
      )
    );

  };


  // =================================
  // CLEAR ALL NOTIFICATIONS
  // =================================

  const handleClearAllNotifications = () => {

    setNotifications([]);

  };


  // =================================
  // ADMIN LOGIN
  // =================================

  if (page === 'admin-login') {
    return (
      <AdminLogin
        onBack={() => setPage('home')}
        onLogin={() => setPage('admin-dashboard')}
      />
    );
  }


  // =================================
  // ADMIN DASHBOARD
  // =================================

  if (page === 'admin-dashboard') {
    return (
      <AdminDashboard
        onNavigate={(nextPage) => setPage(nextPage)}
        onLogout={() => setPage('admin-login')}
      />
    );
  }


  // =================================
  // USER MANAGEMENT
  // =================================

  if (page === 'user-management') {
    return (
      <UserManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }


  // =================================
  // USER DASHBOARD
  // =================================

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


  // =================================
  // EXPLORE CELEBRITIES
  // =================================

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


  // =================================
  // CELEBRITY PROFILE
  // =================================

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


  // =================================
  // BOOK CELEBRITY
  // =================================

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


  // =================================
  // BOOKING CONFIRMATION
  // =================================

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


  // =================================
  // MY BOOKINGS
  // =================================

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


  // =================================
  // USER PROFILE
  // =================================

  if (page === 'user-profile') {
    return (
      <UserProfile
        user={userProfile}

        onBack={() => setPage('user-dashboard')}

        onSave={(updatedProfile) => {
          setUserProfile(updatedProfile);
        }}

        onLogout={() => setPage('login')}

      />
    );
  }


  // =================================
  // NOTIFICATIONS
  // =================================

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


  // =================================
  // CONTACT AND HELP
  // =================================

  if (page === 'contact-help') {
    return (
      <ContactHelp
        onBack={() => setPage('user-dashboard')}

        onLogout={() => setPage('login')}

      />
    );
  }


  // =================================
  // USER SETTINGS
  // =================================

  if (page === 'user-settings') {
    return (
      <UserSettings
        onBack={() => setPage('user-dashboard')}

        onLogout={() => setPage('login')}

      />
    );
  }


  // =================================
  // USER LOGIN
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


  // =================================
  // USER SIGNUP
  // =================================

  if (page === 'signup') {
    return (
      <SignUp
        onBack={() => setPage('login')}

        onLogin={() => setPage('login')}

      />
    );
  }


  // =================================
  // LANDING PAGE
  // =================================

  return (
    <Landing
      onJoin={() => setPage('login')}

      onAdminLogin={() => setPage('admin-login')}

    />
  );

}

export default App;
