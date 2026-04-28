import { failure, lock, resume, success } from '../../data/tracking';

export const AuthEvents = {
  pinSetupCompleted: () => success('auth.pin_setup'),
  pinEntrySuccess: () => success('auth.pin_entry'),
  pinEntryFailed: () => failure('auth.pin_entry'),
  sessionLocked: () => lock('auth.session'),
  sessionResumed: () => resume('auth.session'),
};
