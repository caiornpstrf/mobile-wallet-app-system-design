import { auth } from './auth';
import { wallet } from './wallet';

const en = { auth, wallet } as const;

export default en;
export type TranslationSchema = typeof en;
