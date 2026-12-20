import { Platform } from 'react-native';
import { configureClient, configureApiBase } from '@careconnect/api-client';
import { LOCAL_API_PORT } from './environment';

/**
 * Where the app finds the CareConnect API. Set EXPO_PUBLIC_API_URL (e.g.
 * `https://<your-computer>:5501/api`) for a phone. Otherwise the app targets the
 * local API on EXPO_PUBLIC_API_PORT (default 5500). The Android emulator reaches the
 * host machine at 10.0.2.2 rather than localhost.
 */
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (Platform.OS === 'android' ? `http://10.0.2.2:${LOCAL_API_PORT}/api` : `http://127.0.0.1:${LOCAL_API_PORT}/api`);

if (!/^https:\/\//.test(API_URL) && !/^http:\/\/(127\.0\.0\.1|localhost|10\.0\.2\.2)(:\d+)?\//.test(API_URL))
  throw new Error('Use HTTPS for physical devices.');
configureClient('mobile');
configureApiBase(API_URL);
