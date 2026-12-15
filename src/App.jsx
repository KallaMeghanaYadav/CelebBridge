
import { useState, useEffect, useRef } from 'react';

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

// COMMON CELEBRITY LAYOUT
import CelebrityLayout from './Celebrity/CelebrityLayout';


function App() {

  // =================================
  // GLOBAL STATES
  // =================================

  const [page, setPage] = useState('home');

  const [selectedCelebrity, setSelectedCelebrity] = useState(null);

  const [bookings, setBookings] = useState([]);

  const [bookingDetails, setBookingDetails] = useState(null);

  const [notifications, setNotifications] = useState([]);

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
  // USER NOTIFICATION POPUP STATE
  // =================================

  const [userPopupNotification, setUserPopupNotification] = useState(null);

  const previousUserNotificationIds = useRef(
    new Set(notifications.map(item => item.id))
  );

  const userPages = [
    'user-dashboard',
    'explore-celebrities',
    'celebrity-profile',
    'celebrityProfile',
    'book-celebrity',
    'booking',
    'booking-confirmation',
    'my-bookings',
    'user-profile',
    'notifications',
    'contact-help',
    'user-settings'
  ];


  // =================================
  // DETECT NEW USER NOTIFICATIONS
  // =================================

  useEffect(() => {

    const currentIds = new Set(
      notifications.map(item => item.id)
    );

    const newNotifications = notifications.filter(
      item =>
        item.id &&
        !previousUserNotificationIds.current.has(item.id)
    );

    if (
      userPages.includes(page) &&
      newNotifications.length > 0
    ) {
      setUserPopupNotification(newNotifications[0]);
    }

    previousUserNotificationIds.current = currentIds;

  }, [notifications, page]);


  // =================================
  // AUTO CLOSE USER POPUP
  // =================================

  useEffect(() => {

    if (!userPopupNotification) return;

    const timer = setTimeout(() => {
      setUserPopupNotification(null);
    }, 5000);

    return () => clearTimeout(timer);

  }, [userPopupNotification]);


  // =================================
  // USER PAGE WRAPPER WITH LEFT SIDEBAR
  // =================================

  const renderUserPage = (content) => {

    // USER SIDEBAR MENU

    const userMenu = [
      {
        heading: 'MAIN MENU',
        items: [
          {
            name: 'Dashboard',
            icon: '🏠',
            page: 'user-dashboard'
          },
          {
            name: 'Explore Celebrities',
            icon: '🌟',
            page: 'explore-celebrities'
          },
          {
            name: 'My Bookings',
            icon: '📅',
            page: 'my-bookings'
          },
          {
            name: 'Notifications',
            icon: '🔔',
            page: 'notifications'
          }
        ]
      },
      {
        heading: 'ACCOUNT',
        items: [
          {
            name: 'My Profile',
            icon: '👤',
            page: 'user-profile'
          },
          {
            name: 'Settings',
            icon: '⚙️',
            page: 'user-settings'
          },
          {
            name: 'Contact & Help',
            icon: '💬',
            page: 'contact-help'
          }
        ]
      }
    ];

    // ACTIVE MENU HIGHLIGHT

    const activeMenuPage = [
      'celebrity-profile',
      'celebrityProfile',
      'book-celebrity',
      'booking',
      'booking-confirmation'
    ].includes(page)
      ? 'explore-celebrities'
      : page;

    return (

      <div
        className="user-main-layout"
        style={{
          display: 'flex',
          minHeight: '100vh',
          width: '100%',
          background: '#090B20',
          color: '#ffffff'
        }}
      >

        {/* =================================
            LEFT SIDE MAIN MENU
        ================================= */}

        <aside
          className="user-main-sidebar"
          style={{
            width: '260px',
            minWidth: '260px',
            height: '100vh',
            position: 'fixed',
            top: 0,
            left: 0,
            background: '#111329',
            borderRight: '1px solid rgba(179,138,255,0.2)',
            padding: '25px 16px',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1000,
            overflowY: 'auto',
            boxSizing: 'border-box'
          }}
        >

          {/* LOGO */}

          <div
            style={{
              fontSize: '25px',
              fontWeight: '800',
              marginBottom: '35px',
              paddingLeft: '8px',
              letterSpacing: '-1px',
              color: '#ffffff'
            }}
          >
            Celeb<span style={{ color: '#B38AFF' }}>Bridge.</span>
          </div>


          {/* WELCOME SECTION */}

          <div
            style={{
              background: 'rgba(179,138,255,0.09)',
              padding: '15px',
              borderRadius: '12px',
              marginBottom: '30px'
            }}
          >

            <p
              style={{
                color: '#aaa6c3',
                fontSize: '13px',
                margin: '0 0 6px'
              }}
            >
              Welcome Back!
            </p>

            <h3
              style={{
                margin: 0,
                fontSize: '16px',
                color: '#ffffff'
              }}
            >
              User Dashboard
            </h3>

          </div>


          {/* NAVIGATION MENU */}

          <nav style={{ flex: 1 }}>

            {userMenu.map((section) => (

              <div
                key={section.heading}
                style={{ marginBottom: '28px' }}
              >

                <p
                  style={{
                    color: '#77758f',
                    fontSize: '11px',
                    fontWeight: '700',
                    letterSpacing: '1.5px',
                    paddingLeft: '12px',
                    marginBottom: '12px'
                  }}
                >
                  {section.heading}
                </p>

                {section.items.map((item) => (

                  <button
                    key={item.page}
                    type="button"
                    onClick={() => setPage(item.page)}
                    className={
                      activeMenuPage === item.page
                        ? 'user-main-menu-item active'
                        : 'user-main-menu-item'
                    }
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '13px',
                      padding: '13px 14px',
                      marginBottom: '7px',
                      border: 'none',
                      borderRadius: '9px',
                      background:
                        activeMenuPage === item.page
                          ? 'linear-gradient(90deg, #7545BD, #512B78)'
                          : 'transparent',
                      color:
                        activeMenuPage === item.page
                          ? '#ffffff'
                          : '#c4c2d5',
                      fontSize: '14px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: '0.3s',
                      fontWeight:
                        activeMenuPage === item.page
                          ? '600'
                          : '400'
                    }}
                  >

                    <span
                      style={{
                        fontSize: '18px',
                        width: '23px',
                        textAlign: 'center'
                      }}
                    >
                      {item.icon}
                    </span>

                    <span>{item.name}</span>

                  </button>

                ))}

              </div>

            ))}

          </nav>


          {/* LOGOUT BUTTON */}

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255,255,255,0.1)'
            }}
          >

            <button
              type="button"
              onClick={() => {
                setUserPopupNotification(null);
                setPage('login');
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '13px',
                padding: '13px 14px',
                background: 'transparent',
                border: 'none',
                color: '#ff8585',
                fontSize: '15px',
                cursor: 'pointer',
                borderRadius: '9px',
                textAlign: 'left'
              }}
            >
              <span>🚪</span>
              Logout
            </button>

          </div>

        </aside>


        {/* =================================
            RIGHT SIDE PAGE CONTENT
        ================================= */}

        <main
          className="user-main-page-content"
          style={{
            marginLeft: '260px',
            width: 'calc(100% - 260px)',
            minHeight: '100vh',
            boxSizing: 'border-box',
            overflowX: 'hidden',
            position: 'relative'
          }}
        >

          {content}

        </main>


        {/* =================================
            USER NOTIFICATION POPUP
        ================================= */}

        {userPopupNotification && (

          <div
            className="user-notification-toast"
            role="status"
            onClick={() => {
              setUserPopupNotification(null);
              setPage('notifications');
            }}
          >

            <div className="user-toast-icon">
              ♢
            </div>

            <div className="user-toast-content">

              <div className="user-toast-heading">

                <h4>
                  {userPopupNotification.title || 'New Notification'}
                </h4>

                <span>Just now</span>

              </div>

              <p>
                {userPopupNotification.message ||
                  'You have received a new notification.'}
              </p>

              <span className="user-toast-link">
                View Notifications →
              </span>

            </div>

            <button
              type="button"
              className="user-toast-close"
              aria-label="Close notification"
              onClick={(event) => {
                event.stopPropagation();
                setUserPopupNotification(null);
              }}
            >
              ×
            </button>

          </div>

        )}

      </div>

    );

  };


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


  // =================================
  // USER CANCELS BOOKING
  // =================================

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


  // =================================
  // ADMIN OR CELEBRITY UPDATES
  // BOOKING STATUS
  // =================================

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
  // COMMON CELEBRITY PAGE LAYOUT
  // =================================

  const renderCelebrityPage = (content) => {

    return (
      <CelebrityLayout
        activePage={page}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
        notifications={notifications}
      >
        {content}
      </CelebrityLayout>
    );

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
  // ALL ADMIN PAGES
  // SHARED ADMIN DASHBOARD LAYOUT
  // =================================

  const adminPages = [
    'admin-dashboard',
    'user-management',
    'celebrity-management',
    'shop-owner-management',
    'manager-management',
    'booking-management',
    'reports',
    'admin-settings'
  ];

  if (adminPages.includes(page)) {

    let adminContent = null;

    switch (page) {

      case 'user-management':
        adminContent = (
          <UserManagement
            onBack={() => setPage('admin-dashboard')}
          />
        );
        break;

      case 'celebrity-management':
        adminContent = (
          <CelebrityManagement
            onBack={() => setPage('admin-dashboard')}
          />
        );
        break;

      case 'shop-owner-management':
        adminContent = (
          <ShopOwnerManagement
            onBack={() => setPage('admin-dashboard')}
          />
        );
        break;

      case 'manager-management':
        adminContent = (
          <ManagerManagement
            onBack={() => setPage('admin-dashboard')}
          />
        );
        break;

      case 'booking-management':
        adminContent = (
          <BookingManagement
            bookings={bookings}
            onBack={() => setPage('admin-dashboard')}
            onUpdateStatus={handleUpdateBookingStatus}
          />
        );
        break;

      case 'reports':
        adminContent = (
          <ReportsAnalytics
            bookings={bookings}
            onBack={() => setPage('admin-dashboard')}
          />
        );
        break;

      case 'admin-settings':
        adminContent = (
          <AdminSettings
            onBack={() => setPage('admin-dashboard')}
            onLogout={() => setPage('admin-login')}
          />
        );
        break;

      default:
        adminContent = null;
    }

    return (
      <AdminDashboard
        activePage={page}
        onNavigate={setPage}
        onLogout={() => setPage('admin-login')}
        bookings={bookings}
      >
        {adminContent}
      </AdminDashboard>
    );

  }


  // =================================
  // CELEBRITY DASHBOARD
  // =================================

  if (page === 'celebrity-dashboard') {

    return renderCelebrityPage(
      <CelebrityDashboard
        bookings={bookings}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
      />
    );

  }


  // =================================
  // CELEBRITY PROFILE
  // =================================

  if (page === 'celebrity-my-profile') {

    return renderCelebrityPage(
      <MyProfile
        user={userProfile}
        onBack={() => setPage('celebrity-dashboard')}
        onSave={(updatedProfile) => {
          setUserProfile(updatedProfile);
        }}
        onLogout={() => setPage('login')}
        hideSidebar
      />
    );

  }


  // =================================
  // CELEBRITY BOOKING REQUESTS
  // =================================

  if (page === 'celebrity-booking-requests') {

    return renderCelebrityPage(
      <BookingRequests
        bookings={bookings}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
        onUpdateBookingStatus={handleUpdateBookingStatus}
      />
    );

  }


  // =================================
  // CELEBRITY MY BOOKINGS
  // =================================

  if (page === 'celebrity-my-bookings') {

    return renderCelebrityPage(
      <CelebrityMyBookings
        bookings={bookings}
        onBack={() => setPage('celebrity-dashboard')}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
      />
    );

  }


  // =================================
  // CELEBRITY AVAILABILITY
  // =================================

  if (page === 'celebrity-availability') {

    return renderCelebrityPage(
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

    return renderCelebrityPage(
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

    return renderCelebrityPage(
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

    return renderCelebrityPage(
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

    return renderCelebrityPage(
      <CelebritySettings
        onBack={() => setPage('celebrity-dashboard')}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
      />
    );

  }


  // =================================
  // USER DASHBOARD
  // =================================

  if (page === 'user-dashboard') {

    return renderUserPage(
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

    return renderUserPage(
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
  // CELEBRITY PROFILE FOR USER
  // =================================

  if (
    page === 'celebrity-profile' ||
    page === 'celebrityProfile'
  ) {

    if (!selectedCelebrity) {

      return renderUserPage(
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

    return renderUserPage(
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

    return renderUserPage(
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


  // =================================
  // BOOKING CONFIRMATION
  // =================================

  if (page === 'booking-confirmation') {

    return renderUserPage(
      <BookingConfirmation
        booking={bookingDetails}
        onExplore={() => setPage('explore-celebrities')}
        onDashboard={() => setPage('user-dashboard')}
        onMyBookings={() => setPage('my-bookings')}
      />
    );

  }


  // =================================
  // USER MY BOOKINGS
  // =================================

  if (page === 'my-bookings') {

    return renderUserPage(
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

    return renderUserPage(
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


  // =================================
  // USER NOTIFICATIONS
  // =================================

  if (page === 'notifications') {

    return renderUserPage(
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
  // CONTACT & HELP
  // =================================

  if (page === 'contact-help') {

    return renderUserPage(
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

    return renderUserPage(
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
