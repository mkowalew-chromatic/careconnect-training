# Patient portal for iOS and Android

Start the CareConnect stack with `npm run dev` from the repository root.
In another terminal, open the Expo app.

```sh
npm run ios --workspace=@careconnect/portal-mobile
# or
npm run android --workspace=@careconnect/portal-mobile
```

Install Xcode for the iOS simulator or Android Studio for the Android emulator.
Sign in as `alice.smith@se-tools.net` with the demo password `CareConnect1!`.

The app uses `http://127.0.0.1:5500/api` on iOS and
`http://10.0.2.2:5500/api` on the Android emulator. Both reach the API on the
computer running the training stack. Set `EXPO_PUBLIC_API_URL` before starting
Expo if you chose a different API port.

## Use your phone

The simulator is the simplest option. A physical device needs a trusted private network and a certificate trusted by the phone with your computer's LAN IP in its subject alternative names. Store the certificate and private key outside this repository. Keep certificate verification enabled.

From the repository root, choose an unused database directory. In the API terminal set `CARECONNECT_API_HOST` to your computer’s private IPv4 address and `CARECONNECT_TLS_CERT` and `CARECONNECT_TLS_KEY` to absolute file paths. Export a unique random `SEEDED_PASSWORD` (16 to 72 bytes) from your password manager. Export `CARECONNECT_DATA_DIR` as a new absolute path outside your checkout and run `npm run dev`. These settings leave the local web proxy on port 5500 and add an HTTPS listener for mobile on port 5501. Changing the password variable does not change an existing database.

In a separate terminal without those secrets run the following, substituting the actual LAN IP.

```sh
EXPO_PUBLIC_API_URL=https://192.168.1.20:5501/api npm run dev --workspace=@careconnect/portal-mobile
```

Sign in as Alice using the private password. Stop both terminals when done. If the phone cannot trust the certificate, use an emulator. For the native stories alone run `npm run storybook:mobile`. They use fixtures and need no API.

## Verify the bundles

```sh
npm run build --workspace=@careconnect/portal-mobile
```
