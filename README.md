# Issue Reporter

A Progressive Web App (PWA) for reporting public facility issues, such as broken
street lights, potholes, litter and damaged facilities. Each report can include
a photo and the location where it was taken. Reports are stored on the device,
and the app can be installed on the home screen and used offline.

Built for COMP10013 Dynamic Web Technologies (CW01), using React JS as a PWA.

**Live app:** https://public-issue-reporter-sable.vercel.app

## Features

- Create, view, edit and delete reports (full CRUD)
- Mark reports as Open or Resolved
- Take a photo with the phone camera (MediaDevices / getUserMedia API)
- Record the current location automatically (Geolocation API), with a map link
- Share a report through the phone's share sheet (Web Share API)
- Filter reports by category and see report counts
- Data saved on the device with localStorage, so it stays after closing the app
- Installable on the home screen and usable offline (manifest + service worker)

## Technologies

- React 18 (function components and hooks: useState, useEffect, useRef)
- Vite (development server and build tool)
- localStorage (on-device storage)
- Web App Manifest and Service Worker (PWA)
- Vercel (hosting with HTTPS, required for the camera and location APIs)

## Project structure

```
index.html                  page shell and PWA settings
public/manifest.webmanifest app name, icons and display mode
public/sw.js                service worker for offline use
public/*.png                app icons
src/main.jsx                starts React and registers the service worker
src/App.jsx                 screens, CRUD, location and sharing
src/CameraCapture.jsx       camera preview and photo capture
src/styles.css              styles for a mobile layout
```

## Installation and running locally

Requires Node.js (LTS version).

```bash
git clone https://github.com/patatotototomato/public-issue-reporter.git
cd public-issue-reporter
npm install
npm run dev
```

Then open the address shown in the terminal. Note: the camera and location only
work on `https://` addresses or `localhost`, so the best way to test on a phone is
the live Vercel link.

To build for production:

```bash
npm run build
```

## Installing on an iPhone# Issue Reporter

A Progressive Web App (PWA) for reporting public facility issues, such as broken
street lights, potholes, litter and damaged facilities. Each report can include
a photo and the location where it was taken. Reports are stored on the device,
and the app can be installed on the home screen and used offline.

Built for COMP10013 Dynamic Web Technologies (CW01), using React JS as a PWA.

**Live app:** https://public-issue-reporter-sable.vercel.app

## Features

- Create, view, edit and delete reports (full CRUD)
- Mark reports as Open or Resolved
- Take a photo with the phone camera (MediaDevices / getUserMedia API)
- Record the current location automatically (Geolocation API), with a map link
- Share a report through the phone's share sheet (Web Share API)
- Filter reports by category and see report counts
- Data saved on the device with localStorage, so it stays after closing the app
- Installable on the home screen and usable offline (manifest + service worker)

## Technologies

- React 18 (function components and hooks: useState, useEffect, useRef)
- Vite (development server and build tool)
- localStorage (on-device storage)
- Web App Manifest and Service Worker (PWA)
- Vercel (hosting with HTTPS, required for the camera and location APIs)

## Project structure

```
index.html                  page shell and PWA settings
public/manifest.webmanifest app name, icons and display mode
public/sw.js                service worker for offline use
public/*.png                app icons
src/main.jsx                starts React and registers the service worker
src/App.jsx                 screens, CRUD, location and sharing
src/CameraCapture.jsx       camera preview and photo capture
src/styles.css              styles for a mobile layout
```

## Installation and running locally

Requires Node.js (LTS version).

```bash
git clone https://github.com/patatotototomato/public-issue-reporter.git
cd public-issue-reporter
npm install
npm run dev
```

Then open the address shown in the terminal. Note: the camera and location only
work on `https://` addresses or `localhost`, so the best way to test on a phone is
the live Vercel link.

To build for production:

```bash
npm run build
```

## Installing on an iPhone

1. Open the live link in Safari.
2. Tap the Share button, then **Add to Home Screen**.
3. Open the app from the home screen icon and allow camera and location access.

## How to use

1. Tap **+ New report**. Your location is captured automatically.
2. Enter a title and description, and choose a category.
3. Tap **Take photo** to add a picture of the issue.
4. Tap **Save**. The report appears in the list.
5. Use **Mark resolved**, **Edit**, **Share** or **Delete** on any report.
6. Use the category buttons to filter the list.

1. Open the live link in Safari.
2. Tap the Share button, then **Add to Home Screen**.
3. Open the app from the home screen icon and allow camera and location access.

## How to use

1. Tap **+ New report**. Your location is captured automatically.
2. Enter a title and description, and choose a category.
3. Tap **Take photo** to add a picture of the issue.
4. Tap **Save**. The report appears in the list.
5. Use **Mark resolved**, **Edit**, **Share** or **Delete** on any report.
6. Use the category buttons to filter the list.
