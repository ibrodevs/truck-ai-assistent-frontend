// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

// Assistant Types
export const ASSISTANT_TYPES = {
  LEGAL: 'legal',
  DRIVER_MATCHING: 'driver_matching',
  GENERAL_HELPER: 'general_helper'
}

// Assistant Display Names
export const ASSISTANT_NAMES = {
  [ASSISTANT_TYPES.LEGAL]: 'Юридический ассистент',
  [ASSISTANT_TYPES.DRIVER_MATCHING]: 'Подбор водителей',
  [ASSISTANT_TYPES.GENERAL_HELPER]: 'Общий помощник'
}

// Assistant Icons (emoji)
export const ASSISTANT_ICONS = {
  [ASSISTANT_TYPES.LEGAL]: '⚖️',
  [ASSISTANT_TYPES.DRIVER_MATCHING]: '👥',
  [ASSISTANT_TYPES.GENERAL_HELPER]: '🤖'
}

// Assistant Gradients
export const ASSISTANT_GRADIENTS = {
  [ASSISTANT_TYPES.LEGAL]: 'from-blue-500 to-cyan-500',
  [ASSISTANT_TYPES.DRIVER_MATCHING]: 'from-green-500 to-emerald-500',
  [ASSISTANT_TYPES.GENERAL_HELPER]: 'from-purple-500 to-pink-500'
}

// User Roles
export const USER_ROLES = {
  TRUCKER: 'trucker',
  DISPATCHER: 'dispatcher',
  ADMIN: 'admin'
}

// Role-based Assistant Access
export const ROLE_ASSISTANT_ACCESS = {
  [USER_ROLES.TRUCKER]: [ASSISTANT_TYPES.LEGAL, ASSISTANT_TYPES.GENERAL_HELPER],
  [USER_ROLES.DISPATCHER]: [ASSISTANT_TYPES.LEGAL, ASSISTANT_TYPES.DRIVER_MATCHING, ASSISTANT_TYPES.GENERAL_HELPER],
  [USER_ROLES.ADMIN]: [ASSISTANT_TYPES.LEGAL, ASSISTANT_TYPES.DRIVER_MATCHING, ASSISTANT_TYPES.GENERAL_HELPER]
}

// Message Types
export const MESSAGE_TYPES = {
  USER: 'user',
  AI: 'ai',
  SYSTEM: 'system'
}

// Notification Types
export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error'
}

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME: 'theme',
  LANGUAGE: 'language'
}

// Date Formats
export const DATE_FORMATS = {
  FULL: 'DD.MM.YYYY HH:mm:ss',
  DATE: 'DD.MM.YYYY',
  TIME: 'HH:mm',
  SHORT: 'DD.MM.YY'
}

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  USERNAME_MIN_LENGTH: 3,
  PHONE_MIN_LENGTH: 10,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s\-\+\(\)]+$/
}

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [10, 25, 50, 100]
}

// Colors
export const COLORS = {
  PRIMARY: '#3500D3',
  DARK_BG: '#282828',
  DARKER_BG: '#000000',
  TEXT_LIGHT: '#ffffff',
  TEXT_DARK: '#1f1f1f'
}

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  CHAT: '/chat/:assistantType/:conversationId?',
  DRIVER_MATCHING: '/driver-matching',
  HISTORY: '/history',
  SETTINGS: '/settings',
  ANALYTICS: '/analytics'
}

// Animation Durations (ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
}

// Timeouts (ms)
export const TIMEOUTS = {
  API_REQUEST: 30000,
  DEBOUNCE: 300,
  THROTTLE: 1000,
  NOTIFICATION: 5000
}
