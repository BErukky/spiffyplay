# SpiffyPlay React Music Platform

A modern React-based music platform converted from HTML template with authentication system.

## Features

- **Authentication System**: Login and Register pages as entry points
- **Protected Routes**: Main music platform accessible only after authentication
- **Responsive Design**: Mobile-friendly interface
- **Modern React Architecture**: Component-based structure with hooks and context

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   └── ProtectedRoute.js  # Route protection
├── context/
│   └── AuthContext.js     # Authentication state management
├── pages/
│   ├── Login.js           # Login page
│   ├── Register.js        # Registration page
│   └── Dashboard.js       # Main music platform
├── assets/
│   └── css/               # Stylesheets
├── App.js                 # Main app component with routing
└── index.js               # Entry point
```

## Authentication Flow

1. **Entry Point**: Users start at `/login` or `/register`
2. **Registration/Login**: Users create account or sign in
3. **Protected Access**: After authentication, users access the main music platform
4. **Persistent Session**: User session is maintained in localStorage
5. **Logout**: Users can logout and return to login page

## Usage

### Login
- Navigate to `/login`
- Enter email and password
- Click "Sign In" to access the platform

### Register
- Navigate to `/register`
- Fill in name, email, and password
- Agree to terms and click "Create Account"

### Main Platform
- Access artists, albums, songs, events, and gallery
- Music player functionality
- User profile management

## Customization

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `App.js`
3. Update navigation in `Header.js`

### Styling
- Main styles: `src/assets/css/style.css`
- Auth styles: `src/assets/css/auth.css`
- Bootstrap: `src/assets/css/bootstrap.min.css`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Technologies Used

- React 18
- React Router DOM
- Context API for state management
- Bootstrap for responsive design
- CSS3 with custom animations
- Font Awesome icons

## License

This project is licensed under the MIT License.