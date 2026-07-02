jest.mock('../src/config/database', () => ({
  pool: {
    execute: jest.fn().mockResolvedValue([[], []]),
  },
  ping: jest.fn().mockResolvedValue(true),
  runTransaction: jest.fn(),
}));