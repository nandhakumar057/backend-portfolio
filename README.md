# Personal Portfolio Website

A modern, full-stack personal portfolio website built with React, Node.js, Express, and MongoDB.

## Features

### Frontend
- **Responsive Design**: Works seamlessly on mobile and desktop devices
- **Dark/Light Mode**: Toggle between dark and light themes with smooth transitions
- **Smooth Animations**: Built with Framer Motion for engaging user experience
- **Sections**:
  - Hero section with profile and social links
  - About Me section
  - Skills section with progress bars
  - Projects showcase with cards
  - Contact form with validation
- **Modern UI**: Clean, minimalist design using Tailwind CSS
- **SEO-friendly**: Proper meta tags and semantic HTML

### Backend
- **REST API**: Built with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based admin authentication
- **Email Notifications**: Nodemailer integration for contact form submissions
- **Error Handling**: Comprehensive error handling middleware
- **Validation**: Input validation on both frontend and backend

### Admin Dashboard
- Secure admin login
- Add, edit, and delete projects
- Mark projects as featured
- Real-time project management

## Tech Stack

### Frontend
- React.js 18
- Tailwind CSS
- Framer Motion
- React Icons
- React Scroll
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- Nodemailer
- CORS

## Project Structure

```
portfolio/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── About.js
│   │   │   ├── Contact.js
│   │   │   ├── Footer.js
│   │   │   ├── Hero.js
│   │   │   ├── Navbar.js
│   │   │   ├── Projects.js
│   │   │   ├── Skills.js
│   │   │   └── Admin.js
│   │   ├── context/       # React Context
│   │   │   └── ThemeContext.js
│   │   ├── utils/         # Utility functions
│   │   │   └── api.js
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                # Express backend
│   ├── models/            # Mongoose models
│   │   ├── Project.js
│   │   └── Contact.js
│   ├── routes/            # API routes
│   │   ├── projects.js
│   │   ├── contact.js
│   │   └── auth.js
│   ├── middleware/        # Express middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env.example
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd portfolio
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create environment variables:

```bash
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/portfolio

# Server Port
PORT=5000

# JWT Secret for Admin Authentication
JWT_SECRET=your_jwt_secret_key_here

# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Admin Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

**Note**: For email configuration with Gmail, you need to:
1. Enable 2-factor authentication on your Google account
2. Generate an app-specific password: https://myaccount.google.com/apppasswords
3. Use that app password as `EMAIL_PASSWORD`

Start the backend server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

Navigate to the client directory (from the root):

```bash
cd ../client
```

Install dependencies:

```bash
npm install
```

Create environment variables:

```bash
cp .env.example .env
```

Edit `.env` file if needed:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

### 4. Running Both Servers

To run both frontend and backend simultaneously, open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm start
```

## Usage

### Viewing the Portfolio

1. Open your browser and navigate to `http://localhost:3000`
2. Explore the different sections using the navigation menu
3. Toggle dark/light mode using the moon/sun icon
4. Fill out the contact form to test the functionality

### Admin Dashboard

1. Navigate to the Admin component (you may need to add a route for it in your React Router setup)
2. Login with the credentials you set in `.env` (default: admin/admin123)
3. Add, edit, or delete projects
4. Mark projects as featured to highlight them

### Adding Projects

You can add projects either through:
1. **Admin Dashboard**: Use the web interface to add projects dynamically
2. **MongoDB directly**: Insert documents into the `projects` collection
3. **API**: Use POST requests to `/api/projects` (requires authentication)

Example project structure:

```json
{
  "title": "E-Commerce Platform",
  "description": "A full-stack e-commerce platform with payment integration",
  "techStack": ["React", "Node.js", "MongoDB", "Stripe"],
  "githubLink": "https://github.com/yourusername/project",
  "liveLink": "https://project-demo.com",
  "featured": true
}
```

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project (requires auth)
- `PUT /api/projects/:id` - Update project (requires auth)
- `DELETE /api/projects/:id` - Delete project (requires auth)

### Contact
- `POST /api/contact` - Send contact message
- `GET /api/contact` - Get all messages (requires auth)
- `DELETE /api/contact/:id` - Delete message (requires auth)

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token

## Deployment

### Backend Deployment (e.g., Heroku, Render, Railway)

1. Push your code to a git repository
2. Create a new project on your hosting platform
3. Add environment variables in the hosting platform's dashboard
4. Deploy the server folder

### Frontend Deployment (e.g., Vercel, Netlify)

1. Build the React app:
```bash
cd client
npm run build
```

2. Deploy the `build` folder to your hosting platform
3. Update `REACT_APP_API_URL` to point to your production backend URL

### MongoDB Deployment

For production, use MongoDB Atlas:
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in your environment variables

## Customization

### Personalizing the Portfolio

1. **Hero Section**: Edit `client/src/components/Hero.js` to change your name, tagline, and social links
2. **About Section**: Modify `client/src/components/About.js` with your personal information
3. **Skills**: Update the skills array in `client/src/components/Skills.js`
4. **Contact Info**: Change contact details in `client/src/components/Contact.js`
5. **Colors**: Customize colors in `client/tailwind.config.js`

### Adding New Sections

1. Create a new component in `client/src/components/`
2. Import and add it to `client/src/App.js`
3. Add navigation link in `client/src/components/Navbar.js`

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Check your connection string in `.env`
- If using MongoDB Atlas, whitelist your IP address

### CORS Errors
- The backend is configured to allow CORS from all origins in development
- For production, update the CORS configuration in `server/server.js`

### Tailwind CSS Not Working
- Ensure you've installed all dependencies
- Check that `tailwind.config.js` and `postcss.config.js` are in the client root
- Restart the development server

### Email Not Sending
- Verify your email credentials in `.env`
- For Gmail, use an app-specific password (not your regular password)
- Check your spam folder

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please open an issue on the repository or contact the developer.

---

**Built with ❤️ using React, Node.js, and MongoDB**
