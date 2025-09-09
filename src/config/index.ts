export const whiteRoutes: Array<string> = [
  '/',
  '/forgot',
  '/renewpassword',
  '/verification',
  '/resetpassword',
];

export const API_CODE = {
  SUCCESS: '0000', // response success
  EMAIL_NOT_EXIST: '0002', // Email does not exist.
  INVALID_USERNAME: '0050', // You have entered an invalid username. Please try again.
  LOCKED_ACCOUNT: '0051', // Your account has been deactivated, and you are temporarily unable to log into the system. Please contact the system administrator for assistance.
  INVALID_PASSWORD: '0052', // You have entered an invalid password. You have {0} attempts left. Your account will be locked if you have too many failed login attempts.
  RESET_PASSWORD: '0053', // Your password has not been changed for more than 90 days, please change your password.
  INVALID_EMAIL_CODE: '0054', // You have entered an invalid email code. Please try again.
  LOCKED_AFTER_5_ATTEMPTS: '0055', // Locked after 5 failed attempts. Please contact the administrator.
  FIRST_LOGIN: '0056', // First attempt to log in, please set a password first.
  NO_TOKEN: '0060', // No token information found.
  TOKEN_FAILED: '0063', // Token verification failed.
  SESSION_EXPIRED: '0062', // Session expired.
  FORGET_EMAIL_EXPIRED: '0072', // Email information has been used.
  SAME_PASSWORD: '0080', // Your inputted password is same as existing password. Please try again.
};

// 需要 Modal dialog 处理或者不需要 message 弹窗的 error code
export const HANDLE_CODE: Array<string> = [
  API_CODE.SUCCESS,
  API_CODE.INVALID_EMAIL_CODE,
  API_CODE.INVALID_USERNAME,
  API_CODE.INVALID_PASSWORD,
  API_CODE.EMAIL_NOT_EXIST,
  API_CODE.SAME_PASSWORD,
  API_CODE.LOCKED_AFTER_5_ATTEMPTS,
  API_CODE.FIRST_LOGIN,
  API_CODE.RESET_PASSWORD,
  API_CODE.FORGET_EMAIL_EXPIRED,
];
