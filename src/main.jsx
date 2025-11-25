import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route
} from 'react-router-dom';

// Import all components
import App from './App.jsx';
import Layout from './components/Layout.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import UserProfile from './components/UserProfile.jsx';
import Login from './components/Login.jsx';
import BlogDashboard from './components/BlogDashboard.jsx';
import PostDetail from './components/PostDetail.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import './index.css';

// Create router with all routes for Section 5 and Section 8
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      {/* Basic routes for Section 5 exercises */}
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="users/:userId" element={<UserProfile />} />
      <Route path="exercises" element={<App />} />
      
      {/* BlogDash Capstone routes for Section 8 */}
      <Route path="login" element={<Login />} />
      <Route path="dashboard" element={<ProtectedRoute />}>
        <Route index element={<BlogDashboard />} />
        <Route path="post/:postId" element={<PostDetail />} />
      </Route>
    </Route>
  )
);

// Alternative router configuration for demonstration (object syntax)
const alternativeRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "users/:userId", 
        element: <UserProfile />
      },
      {
        path: "exercises",
        element: <App />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "dashboard",
        element: <ProtectedRoute />,
        children: [
          {
            index: true,
            element: <BlogDashboard />
          },
          {
            path: "post/:postId",
            element: <PostDetail />
          }
        ]
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);