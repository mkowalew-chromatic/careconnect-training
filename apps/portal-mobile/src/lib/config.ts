import { Platform } from 'react-native';
import { configureClient, configureApiBase } from '@careconnect/api-client';

/**
 * Where the app finds the CareConnect API. Set EXPO_PUBLIC_API_URL (e.g.
 * `https://<your-computer>:5501/api`) for a phone or custom port. The default
 * targets the local API on port 5500. The Android emulator reaches the
 * host machine at 10.0.2.2 rather than localhost.
 */
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (Platform.OS === 'android' ? 'http://10.0.2.2:5500/api' : 'http://127.0.0.1:5500/api');

if (!/^https:\/\//.test(API_URL) && !/^http:\/\/(127\.0\.0\.1|localhost|10\.0\.2\.2)(:\d+)?\//.test(API_URL))
  throw new Error('Use HTTPS for physical devices.');
configureClient('mobile');
configureApiBase(API_URL);
