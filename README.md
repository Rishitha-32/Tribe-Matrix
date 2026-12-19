# Tribal Matrix – Legal Support Web App

Tribal Matrix is a bilingual (English/Telugu) web application built to help tribal users access legal support easily. Many people do not know their legal rights or where to go for help, and language is also a barrier. This app brings basic legal services together in one simple place, in both English and Telugu.

**Live demo:** https://tribal-matrix.vercel.app

## Features

- **Know Your Rights** – simple information about legal rights
- **Digital Locker** – upload and view legal documents
- **File Grievance** – submit a legal complaint and get a reference ID
- **Track Grievance** – check the status of a submitted grievance using its reference ID
- **Find Lawyer** – view lawyer details for legal help
- **Login / Register** – user sign-in and registration pages
- **Bilingual UI** – switch between English and Telugu

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- React Router

## How to Run

```bash
git clone https://github.com/Rishitha-32/Tribe-Matrix.git
cd Tribe-Matrix
npm install
npm run dev
```

Then open the local link shown in the terminal (usually http://localhost:5173).

## Current Status

This is a front-end prototype. Grievances and digital locker file details are saved in the browser using localStorage, so they stay on the same device. A backend is planned for secure, permanent storage.

## Future Improvements

- Backend with Flask and MySQL for login, grievances and document storage
- Grievance status updates from the admin side
- Voice support in Telugu for users who cannot read
- Live deployment

## Author

**Rallapalli Rishitha**
- GitHub: https://github.com/Rishitha-32
- LinkedIn: https://www.linkedin.com/in/rishitha-rallapalli
