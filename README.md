# RKL Portfolio

A production-ready personal portfolio website built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Futuristic Design** - Clean, monochrome aesthetic with subtle Three.js particle effects
- 🌓 **Dark/Light Mode** - Smooth theme transitions with persistent preference
- 📱 **Fully Responsive** - Optimized for all device sizes
- ⚡ **Performance Optimized** - Lazy loading, code splitting, and optimized assets
- 🔥 **Firebase Integration** - Firestore for data, Storage for media files
- ✨ **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- ♿ **Accessible** - WCAG compliant with keyboard navigation support

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, CSS Transitions
- **3D Effects**: Three.js
- **Backend**: Firebase (Firestore & Storage)
- **Deployment**: Vercel/Netlify ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your_app_id
```

> Note: The site works without Firebase using fallback data for development.

## Project Structure

```
src/
├── animations/     # Framer Motion configs
├── assets/         # Static assets (images, fonts, icons)
├── components/     # Reusable UI components
├── data/           # Static and fallback data
├── hooks/          # Custom React hooks
├── layouts/        # Layout wrappers
├── pages/          # Route-level pages
├── router/         # Routing configuration
├── sections/       # Page sections
├── services/       # Firebase and API services
├── styles/         # Global styles
├── three/          # Three.js scenes and effects
├── types/          # TypeScript interfaces
└── utils/          # Helper utilities
```

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Deployment

The project is ready for deployment on:

- **Vercel**: Connect your repo and deploy
- **Netlify**: Connect your repo and deploy
- **Firebase Hosting**: Run `firebase deploy`

## License

MIT © RKL
