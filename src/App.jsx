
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
import ShopOwnerManagement from './Admin/ShopOwnerManagement';
import ManagerManagement from './Admin/ManagerManagement';
import BookingManagement from './Admin/BookingManagement';
import ReportsAnalytics from './Admin/ReportsAnalytics';
import AdminSettings from './Admin/AdminSetting';

// =================================
// CELEBRITY PAGE IMPORTS
// =================================

import CelebrityDashboard from './Celebrity/CelebrityDashboard';
import MyProfile from './Celebrity/MyProfile';
import BookingRequests from './Celebrity/BookingRequests';
import CelebrityMyBookings from './Celebrity/CelebrityMyBookings';
import AvailabilityManagement from './Celebrity/AvailabilityManagement';
import EarningsPayments from './Celebrity/EarningsPayments';
import ReviewsRatings from './Celebrity/ReviewsRatings';
import CelebrityNotifications from './Celebrity/CelebrityNotifications';
import CelebritySettings from './Celebrity/CelebritySettings';

function App() {

  // =================================
  // GLOBAL STATES
  // =================================

  const [page, setPage] = useState('home');

  const [selectedCelebrity, setSelectedCelebrity] = useState(null);

  const [bookings, setBookings] = useState([]);

  const [bookingDetails, setBookingDetails] = useState(null);

  const [notifications, setNotifications] = useState([]);

  // Customer Reviews
  const [reviews, setReviews] = useState([]);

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
  // ADD CUSTOMER REVIEW
  // =================================

  const handleAddReview = (newReview) => {
    setReviews(prev => [
      {
        ...newReview,
        id: `REV-${Date.now()}`
      },
      ...prev
    ]);
  };


  // =================================
  // NOTIFICATION FUNCTIONS
  // =================================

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

    setNotifications(prev => [
      newNotification,
      ...prev
    ]);

  };


  const handleMarkRead = (id) => {
    setNotifications(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, read: true }
          : item
      )
    );
  };


  const handleMarkAllRead = () => {
    setNotifications(prev =>
      prev.map(item => ({
        ...item,
        read: true
      }))
    );
  };


  const handleDeleteNotification = (id) => {
    setNotifications(prev =>
      prev.filter(item => item.id !== id)
    );
  };


  const handleClearAllNotifications = () => {
    setNotifications([]);
  };


  // =================================
  // BOOKING FUNCTIONS
  // =================================

  const handleBookingSubmit = (details) => {

    const newBooking = {
      ...details,
      id: `CB-${Date.now()}`,
      status: 'Pending Review',
      submittedAt: new Date().toISOString()
    };

    setBookingDetails(newBooking);

    setBookings(prev => [
      newBooking,
      ...prev
    ]);

    addNotification({
      title: 'Booking Request Submitted',
      message: `Your booking request for ${
        newBooking.celebrity?.name || 'the selected celebrity'
      } has been submitted successfully. Await administrator review.`,
      category: 'Bookings',
      type: 'booking'
    });

    setPage('booking-confirmation');
  };


  // User Cancels Booking

  const handleCancelBooking = (bookingId) => {

    const selectedBooking = bookings.find(
      booking => booking.id === bookingId
    );

    if (
      !selectedBooking ||
      ['Cancelled', 'Confirmed', 'Rejected'].includes(selectedBooking.status)
    ) {
      return;
    }

    setBookings(prev =>
      prev.map(booking =>
        booking.id === bookingId
          ? { ...booking, status: 'Cancelled' }
          : booking
      )
    );

    setBookingDetails(prev =>
      prev?.id === bookingId
        ? { ...prev, status: 'Cancelled' }
        : prev
    );

    addNotification({
      title: 'Booking Cancelled',
      message: `Your booking for ${
        selectedBooking.celebrity?.name || 'the selected celebrity'
      } has been cancelled successfully.`,
      category: 'Bookings',
      type: 'cancelled'
    });

  };


  // Admin or Celebrity Updates Booking Status

  const handleUpdateBookingStatus = (bookingId, status) => {

    const selectedBooking = bookings.find(
      booking => booking.id === bookingId
    );

    if (!selectedBooking) return;

    const validStatuses = [
      'Confirmed',
      'Rejected',
      'Cancelled'
    ];

    if (!validStatuses.includes(status)) return;

    if (
      ['Cancelled', 'Rejected'].includes(selectedBooking.status) ||
      selectedBooking.status === 'Confirmed'
    ) {
      return;
    }

    setBookings(prev =>
      prev.map(booking =>
        booking.id === bookingId
          ? { ...booking, status }
          : booking
      )
    );

    setBookingDetails(prev =>
      prev?.id === bookingId
        ? { ...prev, status }
        : prev
    );

    const celebrityName =
      selectedBooking.celebrity?.name ||
      selectedBooking.celebrityName ||
      'your selected celebrity';

    if (status === 'Confirmed') {

      addNotification({
        title: 'Booking Approved',
        message: `Your booking request for ${celebrityName} has been approved.`,
        category: 'Bookings',
        type: 'approved'
      });

    } else if (status === 'Rejected') {

      addNotification({
        title: 'Booking Rejected',
        message: `Your booking request for ${celebrityName} has been rejected.`,
        category: 'Bookings',
        type: 'rejected'
      });

    } else if (status === 'Cancelled') {

      addNotification({
        title: 'Booking Cancelled',
        message: `Your booking request for ${celebrityName} has been cancelled by the administrator.`,
        category: 'Bookings',
        type: 'cancelled'
      });

    }

  };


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


  if (page === 'celebrity-management') {
    return (
      <CelebrityManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }


  if (page === 'shop-owner-management') {
    return (
      <ShopOwnerManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }


  if (page === 'manager-management') {
    return (
      <ManagerManagement
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }


  if (page === 'booking-management') {
    return (
      <BookingManagement
        bookings={bookings}
        onBack={() => setPage('admin-dashboard')}
        onUpdateStatus={handleUpdateBookingStatus}
      />
    );
  }


  if (page === 'admin-settings') {
    return (
      <AdminSettings
        onBack={() => setPage('admin-dashboard')}
        onLogout={() => setPage('admin-login')}
      />
    );
  }


  if (page === 'reports') {
    return (
      <ReportsAnalytics
        bookings={bookings}
        onBack={() => setPage('admin-dashboard')}
      />
    );
  }


  // =================================
  // CELEBRITY PAGES
  // =================================

  if (page === 'celebrity-dashboard') {
    return (
      <CelebrityDashboard
        bookings={bookings}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
      />
    );
  }


  if (page === 'celebrity-my-profile') {
    return (
      <MyProfile
        user={userProfile}
        onBack={() => setPage('celebrity-dashboard')}
        onSave={(updatedProfile) => {
          setUserProfile(updatedProfile);
        }}
        onLogout={() => setPage('login')}
      />
    );
  }


  if (page === 'celebrity-booking-requests') {
    return (
      <BookingRequests
        bookings={bookings}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
        onUpdateBookingStatus={handleUpdateBookingStatus}
      />
    );
  }


  if (page === 'celebrity-my-bookings') {
    return (
      <CelebrityMyBookings
        bookings={bookings}
        onBack={() => setPage('celebrity-dashboard')}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
      />
    );
  }


  if (page === 'celebrity-availability') {
    return (
      <AvailabilityManagement
        onBack={() => setPage('celebrity-dashboard')}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
      />
    );
  }


  // =================================
  // CELEBRITY EARNINGS & PAYMENTS
  // =================================

  if (page === 'celebrity-earnings-payments') {
    return (
      <EarningsPayments
        bookings={bookings}
        onBack={() => setPage('celebrity-dashboard')}
        onNavigateBookings={() => setPage('celebrity-my-bookings')}
        onNavigateProfile={() => setPage('celebrity-my-profile')}
      />
    );
  }


  // =================================
  // CELEBRITY REVIEWS & RATINGS
  // =================================

  if (page === 'celebrity-reviews-ratings') {
    return (
      <ReviewsRatings
        reviews={reviews}
        onBack={() => setPage('celebrity-dashboard')}
        onNavigateBookings={() => setPage('celebrity-my-bookings')}
        onNavigateEarnings={() => setPage('celebrity-earnings-payments')}
        onNavigateProfile={() => setPage('celebrity-my-profile')}
      />
    );
  }
// =================================
// CELEBRITY NOTIFICATIONS
// =================================

if (page === 'celebrity-notifications') {
  return (
    <CelebrityNotifications
      notifications={notifications}
      onBack={() => setPage('celebrity-dashboard')}
      onNavigate={setPage}
      onMarkRead={handleMarkRead}
      onMarkAllRead={handleMarkAllRead}
      onDelete={handleDeleteNotification}
      onClearAll={handleClearAllNotifications}
      onLogout={() => setPage('login')}
    />
  );
}
// =================================
// CELEBRITY SETTINGS
// =================================

if (page === 'celebrity-settings') {
  return (
    <CelebritySettings
      onBack={() => setPage('celebrity-dashboard')}
      onNavigate={setPage}
      onLogout={() => setPage('login')}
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

          if (celebrity) {
            setSelectedCelebrity(celebrity);
          }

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


  if (
    page === 'celebrity-profile' ||
    page === 'celebrityProfile'
  ) {

    if (!selectedCelebrity) {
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

    return (
      <CelebrityProfile
        celebrity={selectedCelebrity}
        onBack={() => {
          setPage('explore-celebrities');
        }}
        onBook={(celebrity) => {

          if (celebrity) {
            setSelectedCelebrity(celebrity);
          }

          setPage('book-celebrity');

        }}
      />
    );
  }


  if (
    page === 'book-celebrity' ||
    page === 'booking'
  ) {
    return (
      <BookCelebrity
        celebrity={selectedCelebrity}
        onBack={() => {

          if (selectedCelebrity) {
            setPage('celebrity-profile');
          } else {
            setPage('explore-celebrities');
          }

        }}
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
      <MyProfile
        user={userProfile}
        onBack={() => setPage('user-dashboard')}
        onSave={(updatedProfile) => {
          setUserProfile(updatedProfile);
        }}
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
  // LOGIN
  // =================================

  if (page === 'login') {
    return (
      <Login
        onBack={() => setPage('home')}
        onSignUp={() => setPage('signup')}
        onAdminLogin={() => setPage('admin-login')}
        onLogin={(role) => {

          if (role === 'celebrity') {
            setPage('celebrity-dashboard');
          } else {
            setPage('user-dashboard');
          }

        }}
      />
    );
  }


  // =================================
  // SIGNUP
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
