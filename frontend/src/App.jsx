
import { useState, useEffect } from 'react';

// =================================
// USER PAGE IMPORTS
// =================================

import Landing from './landing';
import Login from './login';
import SignUp from './signup';
import ForgotPassword from './ForgotPassword';
import ResetPassword from './ResetPassword';
import UserDashboard from './User/UserDashboard';
import MembershipPlans from './User/MembershipPlans';
import ExploreCelebrities from './User/ExploreCelebrities';
import CelebrityProfile from './User/CelebrityProfile';
import BookCelebrity from './User/BookCelebrity';
import MyBookings from './User/MyBooking';
import BookingConfirmation from './User/BookingConfirmation';
import ContactHelp from './User/ContactHelp';
import UserSettings from './User/UserSettings';
import Notifications from './User/Notification';
import DemoPayment from './User/DemoPayment';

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
import CelebrityLayout from './Celebrity/CelebrityLayout';

// =================================
// STORAGE HELPERS
// =================================

const BOOKINGS_STORAGE_KEY = 'celebridge_bookings';
const NOTIFICATIONS_STORAGE_KEY = 'celebridge_notifications';

const CELEBRITY_NOTIFICATIONS_STORAGE_KEY =
  'celebridge_celebrity_notifications';

const readStorage = (key, fallback = []) => {
  try {
    const savedData = localStorage.getItem(key);
    return savedData ? JSON.parse(savedData) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);
    return fallback;
  }
};

// =================================
// CELEBRITY BOOKING NORMALIZER
// =================================

const normalizeCelebrityBooking = (booking) => {
  const celebrityData = Array.isArray(booking.celebrities)
    ? booking.celebrities[0]
    : booking.celebrities;

  const userData = Array.isArray(booking.profiles)
    ? booking.profiles[0]
    : booking.profiles;

  return {
    ...booking,
    id: booking.id,
    celebrity_id: booking.celebrity_id,

    celebrityName:
      celebrityData?.name ||
      booking.celebrity_name ||
      'Selected Celebrity',

    celebrity: {
      id: celebrityData?.id || booking.celebrity_id,
      name:
        celebrityData?.name ||
        booking.celebrity_name ||
        'Selected Celebrity',
      category: celebrityData?.category || '',
      image:
        celebrityData?.image_url ||
        celebrityData?.image ||
        ''
    },

    user: userData || null,

    userName:
      userData?.name ||
      userData?.full_name ||
      'User',

    userEmail: userData?.email || '',
    userPhone: userData?.phone || '',

    eventType: booking.event_type || '',
    eventDate: booking.event_date || '',
    eventTime: booking.event_time || '',
    eventLocation: booking.event_location || '',
    budget: booking.budget || '',

    agreedAmount: booking.agreed_amount ?? '',

    contactNumber: booking.contact_number || '',
    requirements: booking.requirements || '',

    status: booking.status || 'Pending Review',
    submittedAt: booking.created_at || ''
  };
};

// =================================
// NOTIFICATION NORMALIZER
// =================================

const normalizeNotification = (item) => {
  const title = (item.title || '').toLowerCase();

  let type = 'booking';

  if (title.includes('payment')) {
    type = 'payment';
  } else if (title.includes('approved')) {
    type = 'approved';
  } else if (title.includes('rejected')) {
    type = 'rejected';
  } else if (title.includes('cancelled')) {
    type = 'cancelled';
  } else if (title.includes('completed')) {
    type = 'completed';
  }

  return {
    id: item.id,
    title: item.title,
    message: item.message,
    category: item.category || 'Bookings',
    date: item.created_at,
    read: item.is_read,
    type
  };
};

// =================================
// CHECK WHETHER NOTIFICATION ID IS UUID
// =================================

const isValidUUID = (id) => {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    String(id || '')
  );
};

// =================================
// BROWSER URL ROUTING
// =================================

const pagePaths = {
  home: '/',
  login: '/login',
  signup: '/signup',
  'admin-login': '/admin-login',
  'forgot-password': '/forgot-password',
  'reset-password': '/reset-password',

  // USER PAGES
  'user-dashboard': '/user-dashboard',
  'membership-plans': '/membership-plans',
  'explore-celebrities': '/explore-celebrities',
  'celebrity-profile': '/celebrity-profile',
  celebrityProfile: '/celebrity-profile',
  'book-celebrity': '/book-celebrity',
  booking: '/book-celebrity',
  'booking-confirmation': '/booking-confirmation',
  'my-bookings': '/my-bookings',
  'demo-payment': '/demo-payment',
  'user-profile': '/user-profile',
  notifications: '/notifications',
  'contact-help': '/contact-help',
  'user-settings': '/user-settings',

  // ADMIN PAGES
  'admin-dashboard': '/admin-dashboard',
  'user-management': '/user-management',
  'celebrity-management': '/celebrity-management',
  'shop-owner-management': '/shop-owner-management',
  'manager-management': '/manager-management',
  'booking-management': '/booking-management',
  reports: '/reports',
  'admin-settings': '/admin-settings',

  // CELEBRITY PAGES
  'celebrity-dashboard': '/celebrity-dashboard',
  'celebrity-my-profile': '/celebrity-my-profile',
  'celebrity-booking-requests': '/celebrity-booking-requests',
  'celebrity-my-bookings': '/celebrity-my-bookings',
  'celebrity-availability': '/celebrity-availability',
  'celebrity-earnings-payments': '/celebrity-earnings-payments',
  'celebrity-reviews-ratings': '/celebrity-reviews-ratings',
  'celebrity-notifications': '/celebrity-notifications',
  'celebrity-settings': '/celebrity-settings'
};

const getPageFromPath = (pathname) => {
  const matchingPage = Object.keys(pagePaths).find(
    page => pagePaths[page] === pathname
  );

  return matchingPage || 'home';
};

// =================================
// CELEBRITY PAGE NAMES
// =================================

const celebrityPages = [
  'celebrity-dashboard',
  'celebrity-my-profile',
  'celebrity-booking-requests',
  'celebrity-my-bookings',
  'celebrity-availability',
  'celebrity-earnings-payments',
  'celebrity-reviews-ratings',
  'celebrity-notifications',
  'celebrity-settings'
];

// =================================
// MAIN APP
// =================================

function App() {

  // =================================
  // GLOBAL PAGE STATE WITH URL
  // =================================

  const [page, setPageState] = useState(() =>
    getPageFromPath(window.location.pathname)
  );

  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');

  const setPage = (nextPage) => {
    const nextPath = pagePaths[nextPage] || '/';

    if (window.location.pathname !== nextPath) {
      window.history.pushState(
        { page: nextPage },
        '',
        nextPath
      );
    }

    setPageState(nextPage);
  };

  // =================================
  // GLOBAL USER PROFILE STATE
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
  // AUTHENTICATE USER WITH BACKEND
  // =================================

  const handleAuthentication = async (email, password, role) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password, role })
      });

      const result = await response.json();
      const loggedInUser = result.user || result.data?.user;

      if (!response.ok || !loggedInUser) {
        return {
          success: false,
          message:
            result.message ||
            result.error ||
            'Login failed. Please check your details and try again.'
        };
      }

      setUserProfile(previousProfile => ({
        ...previousProfile,
        fullName:
          loggedInUser.name ||
          loggedInUser.full_name ||
          '',
        email: loggedInUser.email || email,
        phone: loggedInUser.phone || ''
      }));

      if (loggedInUser.role === 'admin') {
        setPage('admin-dashboard');
      } else if (loggedInUser.role === 'celebrity') {
        setPage('celebrity-dashboard');
      } else if (loggedInUser.role === 'user') {
        setPage('user-dashboard');
      } else {
        return {
          success: false,
          message: 'This account has an unsupported role.'
        };
      }

      return { success: true, user: loggedInUser };

    } catch (error) {
      console.error('Login request failed:', error);

      return {
        success: false,
        message: 'Unable to connect to the server. Please try again.'
      };
    }
  };

  // =================================
  // HANDLE BROWSER BACK AND FORWARD
  // =================================

  useEffect(() => {
    const handleBrowserNavigation = () => {
      const previousPage = getPageFromPath(
        window.location.pathname
      );

      setPageState(previousPage);
    };

    window.addEventListener(
      'popstate',
      handleBrowserNavigation
    );

    return () => {
      window.removeEventListener(
        'popstate',
        handleBrowserNavigation
      );
    };
  }, []);

  // =================================
  // GLOBAL STATES
  // =================================

  const [selectedCelebrity, setSelectedCelebrity] = useState(null);

  const [bookings, setBookings] = useState(() =>
    readStorage(BOOKINGS_STORAGE_KEY, [])
  );

  const [bookingDetails, setBookingDetails] = useState(null);

  const [payments, setPayments] = useState([]);

  // DEMO PAYMENT STATES
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedPaymentBooking, setSelectedPaymentBooking] = useState(null);

  const [notifications, setNotifications] = useState(() =>
    readStorage(NOTIFICATIONS_STORAGE_KEY, [])
  );

  const [celebrityNotifications, setCelebrityNotifications] = useState(() =>
    readStorage(CELEBRITY_NOTIFICATIONS_STORAGE_KEY, [])
  );

  const [reviews, setReviews] = useState([]);
  const [reviewedIds, setReviewedIds] = useState([]);

  // =================================
  // USER NOTIFICATION POPUP STATES
  // =================================

  const [userPopupNotification, setUserPopupNotification] = useState(null);

  const [pendingUserPopupNotifications, setPendingUserPopupNotifications] =
    useState([]);

  // =================================
  // FETCH CELEBRITY BOOKINGS FROM SUPABASE
  // =================================

  useEffect(() => {
    if (!celebrityPages.includes(page)) return;

    let isActive = true;

    const fetchCelebrityBookings = async () => {
      try {
        setBookings([]);

        const response = await fetch('/api/celebrity/bookings', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store'
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          console.error(
            'Unable to fetch celebrity bookings:',
            result
          );

          if (isActive) setBookings([]);
          return;
        }

        const savedBookings =
          result.bookings ||
          result.data?.bookings ||
          [];

        const formattedBookings = savedBookings.map(
          normalizeCelebrityBooking
        );

        if (isActive) {
          setBookings(formattedBookings);

          console.log(
            'Celebrity bookings loaded from Supabase:',
            formattedBookings
          );
        }

      } catch (error) {
        console.error(
          'Celebrity bookings fetch failed:',
          error
        );

        if (isActive) setBookings([]);
      }
    };

    fetchCelebrityBookings();

    return () => {
      isActive = false;
    };
  }, [page]);

  // =================================
  // FETCH CELEBRITY PAYMENTS
  // =================================

  useEffect(() => {
    if (!celebrityPages.includes(page)) return;

    let isActive = true;

    const fetchCelebrityPayments = async () => {
      try {
        setPayments([]);

        const response = await fetch('/api/celebrity/payments', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store'
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          console.error(
            'Unable to fetch celebrity payments:',
            result
          );

          if (isActive) setPayments([]);
          return;
        }

        const savedPayments =
          result.payments ||
          result.data?.payments ||
          [];

        if (isActive) {
          setPayments(savedPayments);

          console.log(
            'Celebrity payments loaded from Supabase:',
            savedPayments
          );
        }

      } catch (error) {
        console.error(
          'Celebrity payments fetch failed:',
          error
        );

        if (isActive) setPayments([]);
      }
    };

    fetchCelebrityPayments();

    return () => {
      isActive = false;
    };
  }, [page]);

  // =================================
  // LOAD USER BOOKINGS, REVIEWS
  // AND PAYMENTS
  // =================================

  useEffect(() => {
    if (page !== 'my-bookings') return;

    let isActive = true;

    const load = async (url) => {
      const response = await fetch(url, {
        cache: 'no-store',
        credentials: 'same-origin'
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Unable to load data.'
        );
      }

      return result;
    };

    load('/api/bookings')
      .then(result => {
        if (isActive) {
          const savedBookings =
            result.bookings ||
            result.data?.bookings ||
            [];

          setBookings(
            savedBookings.map(normalizeCelebrityBooking)
          );
        }
      })
      .catch(error => {
        console.error('Unable to load bookings:', error);
      });

    load('/api/reviews')
      .then(result => {
        if (isActive) {
          setReviewedIds(
            result.reviewedCelebrityIds ||
            result.data?.reviewedCelebrityIds ||
            []
          );
        }
      })
      .catch(error => {
        console.error('Unable to load reviews:', error);
      });

    load('/api/payments')
      .then(result => {
        if (isActive) {
          setPayments(
            result.payments ||
            result.data?.payments ||
            []
          );
        }
      })
      .catch(error => {
        console.error('Unable to load payments:', error);

        if (isActive) setPayments([]);
      });

    return () => {
      isActive = false;
    };
  }, [page]);

  // =================================
  // LOAD CELEBRITY REVIEWS
  // =================================

  useEffect(() => {
    if (page !== 'celebrity-reviews-ratings') return;

    let isActive = true;

    const loadCelebrityReviews = async () => {
      try {
        const response = await fetch('/api/celebrity/reviews', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store'
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          console.error(
            'Unable to load celebrity reviews:',
            result
          );

          if (isActive) setReviews([]);
          return;
        }

        if (isActive) {
          setReviews(
            result.reviews ||
            result.data?.reviews ||
            []
          );
        }

      } catch (error) {
        console.error('Unable to load celebrity reviews:', error);

        if (isActive) setReviews([]);
      }
    };

    loadCelebrityReviews();

    return () => {
      isActive = false;
    };
  }, [page]);

  // =================================
  // SAVE BOOKINGS TO LOCAL STORAGE
  // =================================

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify(bookings)
      );
    } catch (error) {
      console.error('Unable to save bookings:', error);
    }
  }, [bookings]);

  // =================================
  // SAVE USER NOTIFICATIONS
  // =================================

  useEffect(() => {
    try {
      localStorage.setItem(
        NOTIFICATIONS_STORAGE_KEY,
        JSON.stringify(notifications)
      );
    } catch (error) {
      console.error('Unable to save notifications:', error);
    }
  }, [notifications]);

  // =================================
  // SAVE CELEBRITY NOTIFICATIONS
  // =================================

  useEffect(() => {
    try {
      localStorage.setItem(
        CELEBRITY_NOTIFICATIONS_STORAGE_KEY,
        JSON.stringify(celebrityNotifications)
      );
    } catch (error) {
      console.error(
        'Unable to save celebrity notifications:',
        error
      );
    }
  }, [celebrityNotifications]);

  // =================================
  // SYNC DATA BETWEEN BROWSER TABS
  // =================================

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (!event.key) return;

      if (event.key === BOOKINGS_STORAGE_KEY) {
        setBookings(readStorage(BOOKINGS_STORAGE_KEY, []));
      }

      if (event.key === NOTIFICATIONS_STORAGE_KEY) {
        setNotifications(
          readStorage(NOTIFICATIONS_STORAGE_KEY, [])
        );
      }

      if (event.key === CELEBRITY_NOTIFICATIONS_STORAGE_KEY) {
        setCelebrityNotifications(
          readStorage(CELEBRITY_NOTIFICATIONS_STORAGE_KEY, [])
        );
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // =================================
  // USER PAGE NAMES
  // =================================

  const userPages = [
    'user-dashboard',
    'membership-plans',
    'explore-celebrities',
    'celebrity-profile',
    'celebrityProfile',
    'book-celebrity',
    'booking',
    'booking-confirmation',
    'my-bookings',
    'demo-payment',
    'user-profile',
    'notifications',
    'contact-help',
    'user-settings'
  ];

  // =================================
  // FETCH NOTIFICATIONS FROM SUPABASE
  // =================================

  useEffect(() => {
    const isUserPage = userPages.includes(page);
    const isCelebrityPage = celebrityPages.includes(page);

    if (!isUserPage && !isCelebrityPage) return;

    let isActive = true;

    const fetchNotifications = async () => {
      try {
        const response = await fetch('/api/notifications', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store'
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          console.error(
            'Failed to fetch notifications:',
            result
          );
          return;
        }

        const rows =
          result.notifications ||
          result.data?.notifications ||
          [];

        const formattedNotifications = rows.map(
          normalizeNotification
        );

        if (isActive && isUserPage) {
          setNotifications(formattedNotifications);
        }

        if (isActive && isCelebrityPage) {
          setCelebrityNotifications(formattedNotifications);
        }

        console.log(
          'Notifications loaded from Supabase:',
          formattedNotifications
        );

      } catch (error) {
        console.error('Notification fetch error:', error);
      }
    };

    fetchNotifications();

    return () => {
      isActive = false;
    };
  }, [page]);

  // =================================
  // DISPLAY PENDING USER NOTIFICATION
  // =================================

  useEffect(() => {
    if (!userPages.includes(page)) return;
    if (userPopupNotification) return;
    if (pendingUserPopupNotifications.length === 0) return;

    const nextNotification = pendingUserPopupNotifications[0];

    setUserPopupNotification(nextNotification);

    setPendingUserPopupNotifications(prev =>
      prev.filter(item => item.id !== nextNotification.id)
    );
  }, [
    page,
    pendingUserPopupNotifications,
    userPopupNotification
  ]);

  // =================================
  // AUTOMATICALLY CLOSE POPUP
  // AFTER 5 SECONDS
  // =================================

  useEffect(() => {
    if (!userPopupNotification) return;

    const timer = setTimeout(() => {
      setUserPopupNotification(null);
    }, 5000);

    return () => clearTimeout(timer);
  }, [userPopupNotification]);

  // =================================
  // ADD LOCAL USER NOTIFICATION
  // USED FOR CANCELLATION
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

    setPendingUserPopupNotifications(prev => [
      ...prev,
      newNotification
    ]);

    return newNotification;
  };

  // =================================
  // NOTIFICATION API HELPER
  // =================================

  const sendNotificationRequest = async (url, method) => {
    const response = await fetch(url, {
      method,
      credentials: 'same-origin',
      cache: 'no-store'
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || 'Notification action failed.'
      );
    }

    return result;
  };

  // =================================
  // MARK SINGLE CELEBRITY NOTIFICATION
  // AS READ
  // =================================

  const handleCelebrityMarkRead = async (id) => {
    if (!isValidUUID(id)) {
      setCelebrityNotifications(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, read: true }
            : item
        )
      );

      return;
    }

    try {
      await sendNotificationRequest(
        `/api/notifications/${encodeURIComponent(id)}`,
        'PATCH'
      );

      setCelebrityNotifications(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, read: true }
            : item
        )
      );

    } catch (error) {
      console.error(
        'Unable to mark celebrity notification as read:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // MARK ALL CELEBRITY NOTIFICATIONS
  // AS READ
  // =================================

  const handleCelebrityMarkAllRead = async () => {
    try {
      await sendNotificationRequest(
        '/api/notifications',
        'PATCH'
      );

      setCelebrityNotifications(prev =>
        prev.map(item => ({
          ...item,
          read: true
        }))
      );

    } catch (error) {
      console.error(
        'Unable to mark all celebrity notifications as read:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // DELETE SINGLE CELEBRITY NOTIFICATION
  // =================================

  const handleCelebrityDeleteNotification = async (id) => {
    if (!isValidUUID(id)) {
      setCelebrityNotifications(prev =>
        prev.filter(item => item.id !== id)
      );

      return;
    }

    try {
      await sendNotificationRequest(
        `/api/notifications/${encodeURIComponent(id)}`,
        'DELETE'
      );

      setCelebrityNotifications(prev =>
        prev.filter(item => item.id !== id)
      );

    } catch (error) {
      console.error(
        'Unable to delete celebrity notification:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // CLEAR ALL CELEBRITY NOTIFICATIONS
  // =================================

  const handleCelebrityClearAllNotifications = async () => {
    try {
      await sendNotificationRequest(
        '/api/notifications',
        'DELETE'
      );

      setCelebrityNotifications([]);

    } catch (error) {
      console.error(
        'Unable to clear celebrity notifications:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // MARK SINGLE USER NOTIFICATION
  // AS READ
  // =================================

  const handleMarkRead = async (id) => {
    if (!isValidUUID(id)) {
      setNotifications(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, read: true }
            : item
        )
      );

      return;
    }

    try {
      await sendNotificationRequest(
        `/api/notifications/${encodeURIComponent(id)}`,
        'PATCH'
      );

      setNotifications(prev =>
        prev.map(item =>
          item.id === id
            ? { ...item, read: true }
            : item
        )
      );

    } catch (error) {
      console.error(
        'Unable to mark notification as read:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // MARK ALL USER NOTIFICATIONS
  // AS READ
  // =================================

  const handleMarkAllRead = async () => {
    try {
      await sendNotificationRequest(
        '/api/notifications',
        'PATCH'
      );

      setNotifications(prev =>
        prev.map(item => ({
          ...item,
          read: true
        }))
      );

    } catch (error) {
      console.error(
        'Unable to mark all notifications as read:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // DELETE SINGLE USER NOTIFICATION
  // =================================

  const handleDeleteNotification = async (id) => {
    if (!isValidUUID(id)) {
      setNotifications(prev =>
        prev.filter(item => item.id !== id)
      );

      setPendingUserPopupNotifications(prev =>
        prev.filter(item => item.id !== id)
      );

      setUserPopupNotification(prev =>
        prev?.id === id ? null : prev
      );

      return;
    }

    try {
      await sendNotificationRequest(
        `/api/notifications/${encodeURIComponent(id)}`,
        'DELETE'
      );

      setNotifications(prev =>
        prev.filter(item => item.id !== id)
      );

      setPendingUserPopupNotifications(prev =>
        prev.filter(item => item.id !== id)
      );

      setUserPopupNotification(prev =>
        prev?.id === id ? null : prev
      );

    } catch (error) {
      console.error(
        'Unable to delete notification:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // CLEAR ALL USER NOTIFICATIONS
  // =================================

  const handleClearAllNotifications = async () => {
    try {
      await sendNotificationRequest(
        '/api/notifications',
        'DELETE'
      );

      setNotifications([]);
      setPendingUserPopupNotifications([]);
      setUserPopupNotification(null);

    } catch (error) {
      console.error(
        'Unable to clear notifications:',
        error
      );

      alert(error.message);
    }
  };

  // =================================
  // USER PAGE NAVIGATION
  // =================================

  const handleUserNavigation = (nextPage, celebrity = null) => {
    if (celebrity) {
      setSelectedCelebrity(celebrity);
    }

    setPage(nextPage);
  };

  // =================================
  // LANDING PAGE CELEBRITY NAVIGATION
  // =================================

  const handleLandingCelebrityProfile = (celebrity) => {
    setSelectedCelebrity(celebrity);
    setPage('celebrity-profile');
  };

  // =================================
  // USER PAGE WRAPPER
  // =================================

  const renderUserPage = (content) => {
    return (
      <>
        <UserDashboard
          activePage={page}
          onNavigate={handleUserNavigation}
          onLogout={() => setPage('login')}
          notifications={notifications}
          showDashboard={page === 'user-dashboard'}
        >
          {content}
        </UserDashboard>

        {userPopupNotification && (
          <div
            className="user-notification-toast"
            role="status"
            onClick={() => {
              handleMarkRead(userPopupNotification.id);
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
      </>
    );
  };

  // =================================
  // ADD CUSTOMER REVIEW
  // =================================

  const handleAddReview = async (bookingId, rating, reviewText) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          bookingId,
          rating,
          reviewText
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(
          result.message ||
          'Unable to save your review.'
        );

        return false;
      }

      const celebrityId =
        result.celebrityId ||
        result.data?.celebrityId;

      if (celebrityId) {
        setReviewedIds(prev =>
          prev.includes(celebrityId)
            ? prev
            : [...prev, celebrityId]
        );
      }

      return true;

    } catch (error) {
      console.error('Review submission failed:', error);

      alert(
        'Unable to connect to the server. Please try again.'
      );

      return false;
    }
  };

  // =================================
  // BOOKING SUBMISSION - SUPABASE API
  // =================================

  const handleBookingSubmit = async (details) => {
    if (!details || !details.celebrity) {
      alert('Please select a celebrity before submitting your booking.');
      return;
    }

    const celebrityId = details.celebrity.id;

    if (!celebrityId) {
      alert(
        'The selected celebrity does not have a valid database ID. Please go back and select the celebrity again.'
      );
      return;
    }

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          celebrityId,
          eventType: details.eventType,
          eventDate: details.eventDate,
          eventTime: details.eventTime,
          eventLocation: details.eventLocation,
          budget: details.budget,
          contactNumber: details.contactNumber,
          requirements: details.requirements
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success || !result.booking) {
        console.error('Booking API error:', result);

        alert(
          result.message ||
          'Unable to submit your booking. Please try again.'
        );

        return;
      }

      const savedBooking = result.booking;

      const newBooking = {
        ...details,
        id: savedBooking.id,

        celebrityName:
          savedBooking.celebrities?.name ||
          details.celebrity.name ||
          'Selected Celebrity',

        celebrity: {
          ...details.celebrity,
          id: savedBooking.celebrity_id,

          name:
            savedBooking.celebrities?.name ||
            details.celebrity.name,

          category:
            savedBooking.celebrities?.category ||
            details.celebrity.category,

          image:
            savedBooking.celebrities?.image_url ||
            details.celebrity.image
        },

        eventType: savedBooking.event_type,
        eventDate: savedBooking.event_date,
        eventTime: savedBooking.event_time || '',
        eventLocation: savedBooking.event_location,
        budget: savedBooking.budget || '',

        agreedAmount: savedBooking.agreed_amount ?? '',

        contactNumber: savedBooking.contact_number,
        requirements: savedBooking.requirements || '',
        status: savedBooking.status,
        submittedAt: savedBooking.created_at
      };

      setBookings(prev => [
        newBooking,
        ...prev
      ]);

      setBookingDetails(newBooking);

      setPage('booking-confirmation');

    } catch (error) {
      console.error('Booking submission failed:', error);

      alert(
        'Unable to connect to the server. Please check that your backend is running.'
      );
    }
  };

  // =================================
  // USER CANCELS BOOKING
  // UPDATE SUPABASE FIRST
  // =================================

  const handleCancelBooking = async (bookingId) => {
    const selectedBooking = bookings.find(
      booking => booking.id === bookingId
    );

    if (!selectedBooking) {
      console.error('Booking not found:', bookingId);
      return;
    }

    if (
      ['Cancelled', 'Rejected'].includes(
        selectedBooking.status
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `/api/bookings/${encodeURIComponent(bookingId)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'same-origin',
          body: JSON.stringify({
            status: 'Cancelled'
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        console.error('Booking cancellation error:', result);

        alert(
          result.message ||
          'Unable to cancel this booking.'
        );

        return;
      }

    } catch (error) {
      console.error('Cancellation failed:', error);

      alert(
        'Unable to connect to the server. Please try again.'
      );

      return;
    }

    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: 'Cancelled' }
        : booking
    );

    setBookings(updatedBookings);

    setBookingDetails(prev =>
      prev?.id === bookingId
        ? { ...prev, status: 'Cancelled' }
        : prev
    );

    const celebrityName =
      selectedBooking.celebrity?.name ||
      selectedBooking.celebrityName ||
      'the selected celebrity';

    addNotification({
      title: 'Booking Cancelled',
      message: `Your booking for ${celebrityName} has been cancelled successfully.`,
      category: 'Bookings',
      type: 'cancelled'
    });
  };

  // =================================
  // HANDLE BOOKING PAYMENT
  // =================================

  const handlePayment = async (booking) => {
    if (!booking?.id) {
      alert('Invalid booking. Please try again.');
      return false;
    }

    if (booking.status !== 'Confirmed') {
      alert('Only confirmed bookings can be paid.');
      return false;
    }

    // Find an existing payment for this booking.
    const existingPayment = payments.find(
      payment =>
        String(payment.booking_id) === String(booking.id) &&
        ['pending', 'paid'].includes(
          String(payment.status).toLowerCase()
        )
    );

    // Do not allow another payment if already paid.
    if (
      existingPayment &&
      String(existingPayment.status).toLowerCase() === 'paid'
    ) {
      alert('This booking has already been paid.');
      return false;
    }

    // Continue an existing Pending payment.
    if (
      existingPayment &&
      String(existingPayment.status).toLowerCase() === 'pending'
    ) {
      setSelectedPayment(existingPayment);
      setSelectedPaymentBooking(booking);
      setPage('demo-payment');
      return true;
    }

    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          booking_id: booking.id
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        console.error('Payment creation error:', result);

        alert(
          result.message ||
          result.error ||
          'Unable to create payment record. Please try again.'
        );

        return false;
      }

      const savedPayment =
        result.payment ||
        result.data?.payment;

      if (!savedPayment?.id) {
        alert('The server did not return a valid payment record.');
        return false;
      }

      setPayments(prev => [
        savedPayment,
        ...prev.filter(payment => payment.id !== savedPayment.id)
      ]);

      setSelectedPayment(savedPayment);
      setSelectedPaymentBooking(booking);

      setPage('demo-payment');

      return true;

    } catch (error) {
      console.error('Payment request failed:', error);

      alert(
        'Unable to connect to the payment server. Please try again.'
      );

      return false;
    }
  };

  // =================================
  // HANDLE DEMO PAYMENT SIMULATION
  // =================================

  const handleSimulatePayment = async (outcome) => {
    if (!selectedPayment?.id) {
      throw new Error('Payment information is missing.');
    }

    try {
      const response = await fetch(
        `/api/payments/${encodeURIComponent(selectedPayment.id)}/simulate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'same-origin',
          body: JSON.stringify({
            outcome
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
          result.error ||
          'Unable to process simulated payment.'
        );
      }

      const updatedPayment =
        result.payment ||
        result.data?.payment;

      if (!updatedPayment) {
        throw new Error('Payment response is missing.');
      }

      setSelectedPayment(updatedPayment);

      setPayments(prev =>
        prev.map(payment =>
          payment.id === updatedPayment.id
            ? updatedPayment
            : payment
        )
      );

      return updatedPayment;

    } catch (error) {
      console.error('Payment simulation error:', error);
      throw error;
    }
  };

  // =================================
  // ADMIN OR CELEBRITY UPDATES BOOKING
  // SUPABASE PATCH API
  // =================================

  const handleUpdateBookingStatus = async (bookingId, status) => {
    if (!bookingId) {
      console.error('Missing Supabase booking ID.');
      return false;
    }

    const selectedBooking = bookings.find(
      booking => booking.id === bookingId
    );

    const validStatuses = [
      'Confirmed',
      'Rejected',
      'Cancelled',
      'Completed'
    ];

    if (!validStatuses.includes(status)) {
      console.error('Invalid booking status:', status);
      return false;
    }

    if (
      selectedBooking &&
      ['Cancelled', 'Rejected', 'Completed'].includes(
        selectedBooking.status
      )
    ) {
      console.warn('Booking already has a final status.');
      return false;
    }

    let agreedAmount;

    if (status === 'Confirmed') {
      const enteredAmount = window.prompt(
        'Enter the final agreed booking amount in INR:'
      );

      if (enteredAmount === null) {
        return false;
      }

      agreedAmount = Number(enteredAmount);

      if (
        !Number.isFinite(agreedAmount) ||
        agreedAmount <= 0
      ) {
        alert('Please enter a valid amount greater than zero.');
        return false;
      }
    }

    try {
      const response = await fetch(
        `/api/bookings/${encodeURIComponent(bookingId)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'same-origin',
          body: JSON.stringify({
            status,
            ...(agreedAmount !== undefined
              ? { agreed_amount: agreedAmount }
              : {})
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success || !result.booking) {
        console.error('Booking status update error:', result);

        alert(
          result.message ||
          'Unable to update booking status. Please try again.'
        );

        return false;
      }

      const savedBooking = result.booking;

      setBookings(prev =>
        prev.map(booking =>
          booking.id === bookingId
            ? {
                ...booking,
                status: savedBooking.status,
                agreedAmount:
                  savedBooking.agreed_amount ??
                  booking.agreedAmount,
                updatedAt: new Date().toISOString()
              }
            : booking
        )
      );

      setBookingDetails(prev =>
        prev?.id === bookingId
          ? {
              ...prev,
              status: savedBooking.status,
              agreedAmount:
                savedBooking.agreed_amount ??
                prev.agreedAmount
            }
          : prev
      );

      console.log(
        `Booking ${bookingId} updated to ${status}`
      );

      return true;

    } catch (error) {
      console.error('Booking status update failed:', error);

      alert(
        'Unable to connect to the server. Please try again.'
      );

      return false;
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
        notifications={celebrityNotifications}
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
        onLogin={({ email, password }) =>
          handleAuthentication(email, password, 'admin')
        }
      />
    );
  }

  // =================================
  // ADMIN PAGES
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
        notifications={celebrityNotifications}
        onNavigate={setPage}
        onMarkNotificationRead={handleCelebrityMarkRead}
        onMarkAllNotificationsRead={handleCelebrityMarkAllRead}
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
        onSave={setUserProfile}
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
        payments={payments}
        onBack={() => setPage('celebrity-dashboard')}
        onNavigate={setPage}
        onLogout={() => setPage('login')}
        onUpdateBookingStatus={handleUpdateBookingStatus}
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
        notifications={celebrityNotifications}
        onBack={() => setPage('celebrity-dashboard')}
        onNavigate={setPage}
        onMarkRead={handleCelebrityMarkRead}
        onMarkAllRead={handleCelebrityMarkAllRead}
        onDelete={handleCelebrityDeleteNotification}
        onClearAll={handleCelebrityClearAllNotifications}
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
    return renderUserPage(null);
  }

  // =================================
  // USER MEMBERSHIP PLANS
  // =================================

  if (page === 'membership-plans') {
    return renderUserPage(
      <MembershipPlans />
    );
  }

  // =================================
  // EXPLORE CELEBRITIES
  // =================================

  if (page === 'explore-celebrities') {
    return renderUserPage(
      <ExploreCelebrities
        onNavigate={handleUserNavigation}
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
          onNavigate={handleUserNavigation}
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
  // DEMO PAYMENT PAGE
  // =================================

  if (page === 'demo-payment') {
    if (!selectedPayment || !selectedPaymentBooking) {
      return renderUserPage(
        <MyBookings
          bookings={bookings}
          payments={payments}
          onBack={() => setPage('user-dashboard')}
          onCancelBooking={handleCancelBooking}
          reviewedIds={reviewedIds}
          onAddReview={handleAddReview}
          onPay={handlePayment}
        />
      );
    }

    return renderUserPage(
      <DemoPayment
        booking={selectedPaymentBooking}
        payment={selectedPayment}
        onSimulate={handleSimulatePayment}
        onBack={() => setPage('my-bookings')}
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
        payments={payments}
        onBack={() => setPage('user-dashboard')}
        onCancelBooking={handleCancelBooking}
        reviewedIds={reviewedIds}
        onAddReview={handleAddReview}
        onPay={handlePayment}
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
        onSave={setUserProfile}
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
  // FORGOT PASSWORD
  // =================================

  if (page === 'forgot-password') {
    return (
      <ForgotPassword
        initialEmail={forgotPasswordEmail}
        onBack={() => setPage('login')}
      />
    );
  }

  // =================================
  // RESET PASSWORD
  // =================================

  if (page === 'reset-password') {
    return (
      <ResetPassword
        onBackToLogin={() => setPage('login')}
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
        onLogin={({ email, password, role }) =>
          handleAuthentication(email, password, role)
        }
        onForgotPassword={({ email }) => {
          setForgotPasswordEmail(email);
          setPage('forgot-password');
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
      onViewProfile={handleLandingCelebrityProfile}
    />
  );
}

export default App;
