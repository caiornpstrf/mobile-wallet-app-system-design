export const setGenericPassword = jest.fn().mockResolvedValue(true);
export const getGenericPassword = jest.fn().mockResolvedValue({
  service: 'com.walletapp.pin',
  username: 'pin',
  password: '123456',
});
export const resetGenericPassword = jest.fn().mockResolvedValue(true);
