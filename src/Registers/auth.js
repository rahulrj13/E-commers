const USER_ID_KEY = "app_user_id";
const USER_PROFILE_KEY = "app_user_profile";
const PENDING_PROFILE_KEY = "app_pending_profile";
const PENDING_OTP_KEY = "app_pending_otp";

export function generateUserId() {
  return (
    "uid_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
  );
}

export function saveUserSession({ userId, profile }) {
  if (userId) {
    localStorage.setItem(USER_ID_KEY, userId);
  }
  if (profile) {
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  }

  window.dispatchEvent(new CustomEvent("userLogin"));
}

export function savePendingProfile(profile) {
  localStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify(profile));
}

export function getPendingProfile() {
  const raw = localStorage.getItem(PENDING_PROFILE_KEY);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearPendingProfile() {
  localStorage.removeItem(PENDING_PROFILE_KEY);
}

export function getUserId() {
  return localStorage.getItem(USER_ID_KEY);
}

export function getUserProfile() {
  const raw = localStorage.getItem(USER_PROFILE_KEY);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isLoggedIn() {
  return Boolean(getUserId());
}

export function updateUserProfile(updatedProfile) {
  const currentProfile = getUserProfile();
  if (currentProfile) {
    const newProfile = { ...currentProfile, ...updatedProfile };
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(newProfile));
    window.dispatchEvent(new CustomEvent("userLogin"));
    return true;
  }
  return false;
}

export function logoutUser() {
  localStorage.removeItem(USER_ID_KEY);
  localStorage.removeItem(USER_PROFILE_KEY);

  window.dispatchEvent(new CustomEvent("userLogout"));
}

export function generateOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function savePendingOtp(code) {
  localStorage.setItem(PENDING_OTP_KEY, code);
}

export function getPendingOtp() {
  return localStorage.getItem(PENDING_OTP_KEY);
}

export function clearPendingOtp() {
  localStorage.removeItem(PENDING_OTP_KEY);
}

export default {
  generateUserId,
  saveUserSession,
  savePendingProfile,
  getPendingProfile,
  clearPendingProfile,
  getUserId,
  getUserProfile,
  isLoggedIn,
  updateUserProfile,
  logoutUser,
  generateOtpCode,
  savePendingOtp,
  getPendingOtp,
  clearPendingOtp,
};
