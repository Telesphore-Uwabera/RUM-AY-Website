# 🎛️ AY Rwanda Admin Panel

A dedicated admin panel for managing the Adventist Youth Rwanda website content and operations.

## 🚀 Features

- **Dashboard**: Overview of key metrics and recent activities
- **Users Management**: Manage user accounts and profiles
- **Events Management**: Create and manage events
- **Registrations Management**: Handle event registrations
- **Clubs Management**: Manage youth clubs and activities
- **Library Management**: Manage books and categories
- **Contact Management**: Handle contact form submissions
- **Analytics**: View website performance metrics

## 🛠️ Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 🔐 Login Credentials

**Demo Credentials**:
- Username: `admin`
- Password: `admin123`

## 📁 Project Structure

```
admin-panel/
├── src/
│   ├── components/          # Admin panel components
│   ├── pages/              # Admin panel pages
│   ├── assets/             # Images and static assets
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Public assets
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🌐 Access

- **Development**: http://localhost:5173
- **Production**: Configure your hosting service

## 🔧 Technologies

- **Frontend**: React.js, Tailwind CSS
- **Icons**: Heroicons
- **Build Tool**: Vite
- **Styling**: Tailwind CSS

## 📝 Notes

- This admin panel is completely separate from the main website
- Uses mock data for demonstration purposes
- Can be easily integrated with backend APIs
- Responsive design for all device sizes
