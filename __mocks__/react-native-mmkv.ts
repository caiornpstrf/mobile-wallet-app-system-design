export const createMMKV = jest.fn(() => ({
  getString: jest.fn().mockReturnValue(undefined),
  set: jest.fn(),
  remove: jest.fn(),
}));

export const MMKV = jest.fn().mockImplementation(() => ({
  getString: jest.fn().mockReturnValue(undefined),
  set: jest.fn(),
  remove: jest.fn(),
}));
