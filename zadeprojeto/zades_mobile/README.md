# Zades Mobile (Expo)

This is a small Expo scaffold porting parts of the Zades web app to React Native so you can run it on mobile.

Quick start

1. Install dependencies

```powershell
cd zades-mobile
npm install
```

2. Start Expo

```powershell
npm start
```

This will open the Expo dev tools. You can run on Android/iOS simulators or the Expo Go app on your device.

Notes and next steps

- I ported `Topo` and `Footer` and created basic screens: `Home`, `Products`, `ProductDetail`, `Cart`, `Login`.
- Next: wire real data, port more pages, integrate Firebase (see `src/firebase.js` in the web app), and replace mock data.
