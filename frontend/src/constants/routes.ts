// Routes générales (front-end)
export const PAGE_URL = {
  // Pages principales
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  LOGOUT: "/auth/logout",
  REFRESH: "/auth/refresh",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",

  // Listings (annonces)
  ALL_LISTINGS: "/listings/public-listings/", // Toutes les annonces publiques
  LISTING_DETAILS: (id: string) => `/listings/public-listings/${id}`, // Page générique pour une annonce spécifique
  LISTING_EDIT: (id: string) => `/listings/public-listings/${id}/edit`, // Formulaire d'édition

  // My Listings (annonces de l'utilisateur connecté)
  MY_LISTINGS: "/listings/my-listings", // Mes annonces
  MY_LISTING_DETAILS: (id: string) => `/listings/my-listings/${id}`,
  MY_LISTING_CREATE: "/listings/my-listings/create",
  MY_LISTING_EDIT: (id: string) => `/listings/my-listings/${id}/edit`,
  LISTING_SEARCH: '/listings/search', // Route pour la recherche

  // Réservations
  MY_BOOKINGS: "/bookings", // Mes réservations
  MY_BOOKING_DETAILS: (id: string) => `/bookings/${id}`, // Détails d'une réservation
  MY_BOOKING_CREATE: "/bookings/create", // Formulaire de réservation
  MY_BOOKING_EDIT: "/bookings/create", // Formulaire de réservation

  // Avis (reviews)
  REVIEWS: "/reviews", // Page générale pour les avis
  REVIEWS_FOR_LISTING: (id: string) => `/listings/${id}/reviews`, // Avis pour une annonce

  // Autres
  ABOUT: "/about",
  CONTACT: "/contact",
  BLOG: "/blog",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  PROFILE_EDIT: "/profile/edit",

};

// Routes spécifiques à l'API (back-end)
export const API_ROUTES = {

  // Authentification
  REGISTER: "/auth/register",
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
  REFRESH: "/auth/refresh",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",

  // Utilisateurs
  USERS: "/users",
  USER_BY_ID: (id: string) => `/users/${id}`,
  USER_BOOKINGS: (userId: string) => `/users/${userId}/bookings`,
  USER_LISTINGS: (userId: string) => `/users/${userId}/listings`,

  // Listings
  LISTINGS: "/listings",
  LISTING_BY_ID: (id: string) => `/listings/${id}`,
  CREATE_LISTING: "/listings",
  UPDATE_LISTING: (id: string) => `/listings/${id}`,
  DELETE_LISTING: (id: string) => `/listings/${id}`,
  LISTING_SEARCH: '/listings/search',

  // My Listings (annonces de l'utilisateur connecté)
  MY_LISTINGS: "/listings/my-listings",

  // Réservations
  BOOKINGS: "/bookings",
  BOOKING_BY_ID: (id: string) => `/bookings/${id}`,
  CREATE_BOOKING: "/bookings/",
  UPDATE_BOOKING: (id: string) => `/bookings/${id}/update`,
  CANCEL_BOOKING: (id: string) => `/bookings/${id}/cancel`,

  // Avis (reviews)
  REVIEWS: "/reviews",
  REVIEW_BY_ID: (id: string) => `/reviews/${id}`,
  REVIEWS_FOR_LISTING: (listingId: string) =>
    `/listings/${listingId}/reviews`,
  ADD_REVIEW: (listingId: string) => `/listings/${listingId}/reviews/add`,

  // Disponibilités
  AVAILABILITY: (listingId: string) =>
    `/listings/${listingId}/availability`,
  CREATE_AVAILABILITY: (listingId: string) =>
    `/listings/${listingId}/availability/add`,
  UPDATE_AVAILABILITY: (id: string) => `/availability/${id}/update`,
  DELETE_AVAILABILITY: (id: string) => `/availability/${id}/delete`,

  // Dashboard
  DASHBOARD: {
    ALL: "/dashboard/all",
    GLOBAL_STATISTICS: "/dashboard/global-statistics",
    BOOKINGS_OVER_TIME: "/dashboard/bookings-over-time",
    BOOKINGS_BY_STATUS: "/dashboard/bookings-by-status",
    TOP_LISTINGS: "/dashboard/top-listings",
    LISTINGS_BY_PROPERTY_TYPE: "/dashboard/listings-by-property-type",
    USER_STATISTICS: "/dashboard/user-statistics",
    RATINGS_OVER_TIME: "/dashboard/ratings-over-time",
  },

  // Contact
  CONTACT: {
    SEND: "/contact/",
  },
};
