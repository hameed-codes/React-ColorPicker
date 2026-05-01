# 🎨 React Color Picker

> A dual-mode color picker app built with React — pick colors from a color input, grab any color directly from your screen, or extract colors from an uploaded image.

**Live Demo:** [Click here](https://react-color-picker-plum.vercel.app/)

![screenshot](./src/assets/screenshots/ss_1.png)
![screenshot](./src/assets/screenshots/ss_2.png)

---

## Features

- Pick any color using a color input with real-time preview
- **EyeDropper API** — grab any color directly from your screen
- **Image Color Picker** — upload a photo and extract colors from it
- Navbar and Component Selector for smooth navigation between modes
- Scoped component styling using CSS Modules
- Clean and responsive UI

---

## Built With

- React 18
- Vite
- CSS Modules
- Bootstrap 5
- JavaScript (ES6+)
- EyeDropper API (native browser API)

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm

### Installation

```bash
git clone https://github.com/hameed-codes/react-color-picker.git
cd react-color-picker
npm install
npm run dev
```

---

## Folder Structure

```
color-picker-react/
├── public/
├── src/
│   ├── assets/
│   ├── myComponents/
│   │   ├── ColorPicker/
│   │   │   ├── ColorPicker.jsx
│   │   │   └── ColorPicker.module.css
│   │   ├── ImageColorPicker/
│   │   │   ├── UploadImage.jsx
│   │   │   └── UploadImage.module.css
│   │   └── NavBar/
│   │       ├── NavBar.jsx
│   │       └── NavBar.module.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## What I Learned

- Using the native **EyeDropper API** to sample colors from the screen
- Handling image uploads and extracting pixel color data with Canvas API
- Building multi-component apps with a shared Navbar
- Scoping styles per component using CSS Modules
- Managing multiple feature modes within a single React app

---

## Author

**Hameed Khan**
[GitHub](https://github.com/hameed-codes) |
[LinkedIn](https://www.linkedin.com/in/hameed-khan-86157339a)

