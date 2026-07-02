# Shop Client List System
https://trabot21.github.io/shop-client-list/ Click here to see 
A simple web system for creating profiles, built with a client-side interface and an administrator interface, as required by the assignment.

## How to run

No installation or server required.

1. Unzip the folder.
2. Open `index.html` in any web browser (double-click it, or right-click → Open with → your browser).
3. Choose **Client** or **Administrator** from the navigation.

## Project structure

```
ProfileDirectorySystem/
├── index.html        Landing page linking to both interfaces
├── client.html        Client-side interface
├── admin.html          Administrator interface
├── css/
│   └── style.css     Shared styling for all pages
├── js/
│   └── data.js         Shared data layer (create, read, update, delete profiles)
└── README.md            This file
```

## Features

### Client interface (`client.html`)
- Create a profile with name, role, email, and a short bio.
- Receives a unique 6-character access code when a profile is created.
- Can look up their profile later using the access code.
- Can edit their bio or delete their own profile using the access code.

### Administrator interface (`admin.html`)
- Protected by a sign-in screen (demo password: `admin123`).
- Lists every profile in the system.
- Can search profiles by name or email.
- Can view any profile's full bio.
- Can delete any profile.

## How data is stored

Profiles are stored using the browser's `localStorage`, under the key `profileDirectory.profiles`. This means:

- Data is shared between `client.html` and `admin.html` as long as they're opened from the same browser on the same device.
- Data persists across page reloads and browser restarts.
- Data is local to that one browser — it is not shared across different computers or browsers. This is intentional for a lightweight, no-server class project.

All data access goes through `js/data.js`, so the storage mechanism could be swapped for a real backend/database later without changing the two interface pages — only `data.js` would need to change.

## Notes on scope

This is a front-end-only implementation, appropriate for demonstrating the required client-side and administrator interfaces without needing to set up a server or database. The admin password is stored in plain text in `admin.html` for demo purposes only and is not intended as production-grade security.
