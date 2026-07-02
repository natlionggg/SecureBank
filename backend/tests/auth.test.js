const request = require('supertest');
const app = require('../src/app');

describe('POST /api/auth/login', () => {
  it('should reject missing credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({});
    expect(res.statusCode).toBe(400);
  });

  it('should reject invalid username format', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: '!!!invalid', password: 'Test@1234', captcha: 'test' });
    expect(res.statusCode).toBe(400);
  });
});

describe('POST /api/auth/register', () => {
  it('should reject registration without OTP verification', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@gmail.com' });
    expect(res.statusCode).toBe(403);
  });
});

describe('POST /api/auth/reset-password', () => {
  it('should reject password reset without OTP verification', async () => {
    const res = await request(app)
      .post('/api/auth/reset-password')
      .send({ email: 'test@gmail.com', newPassword: 'Test@1234' });
    expect(res.statusCode).toBe(403);
  });
});

describe('POST /api/auth/email-verify-otp', () => {
  it('should reject missing email and OTP', async () => {
    const res = await request(app)
      .post('/api/auth/email-verify-otp')
      .send({});
    expect(res.statusCode).toBe(400);
  });

  it('should reject invalid OTP for non-existent session', async () => {
    const res = await request(app)
      .post('/api/auth/email-verify-otp')
      .send({ email: 'test@gmail.com', otp: '123456' });
    expect(res.statusCode).toBe(400);
  });
});