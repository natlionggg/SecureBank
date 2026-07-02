// Mock the database pool so tests don't need a real MySQL connection
jest.mock('../src/config/database', () => ({
  pool: {
    execute: jest.fn().mockResolvedValue([[], []]),
  },
  ping: jest.fn().mockResolvedValue(true),
  runTransaction: jest.fn(),
}));

// Mock otp.js so Jest never tries to load OtpEmail.tsx
jest.mock('../src/utils/otp', () => ({
  generateOtp: jest.fn().mockReturnValue('123456'),
  saveOtp: jest.fn(),
  verifyOtp: jest.fn().mockReturnValue(false),
  sendOtpEmail: jest.fn().mockResolvedValue(undefined),
}));

// Mock notifications.js so Jest never tries to load PasswordChangedEmail.tsx
jest.mock('../src/utils/notifications', () => ({
  sendPasswordChangedEmail: jest.fn().mockResolvedValue(undefined),
}));

// Mock mailer.js so no real SMTP connection is attempted
jest.mock('../src/utils/mailer', () => ({
  transporter: {
    sendMail: jest.fn().mockResolvedValue({ messageId: 'test' }),
  },
}));