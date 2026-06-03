import React from 'react'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from './pages/Home';
import Abouts from './pages/Abouts';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import Login from './pages/Login';
import DashboardLayout from './pages/DashboardLayout';
import ProfilePage from './pages/ProfilePage';
import OurBlogsPage from './pages/OurBlogsPage';
import CreateBlogPage from './pages/CreateBlogPage';
import EditBlog from './pages/EditBlog';
import Search from './pages/Search';

const router = createBrowserRouter([
  {
    path: "/",
    element: <><Navbar /><Home /><Footer /></>
  },
  {
    path: "/abouts",
    element:<><Navbar /><Abouts /><Footer /></>
  },
  {
    path: "/blogs",
    element: <><Navbar /><Blogs /><Footer /></>
  },
  {
    path: "/blog/:id",
    element: <><Navbar /><BlogPost /><Footer /></>
  },
  {
    path:"/login",
    element: <Login />
  },
  {
    path:"/search",
    element: <><Navbar /><Search /><Footer /></>
  },
 {
    path:"/dashboard",
    element: <><Navbar /><DashboardLayout /></>,
    children:[
      {
        path: "profile",
        element: <ProfilePage />
      },
      {
        path: "our-blogs",
        element: <OurBlogsPage />
      },
      {
        path: "create-blog",
        element: <CreateBlogPage />
      },
      {
        path: "create-blog/:blogId",
        element: <EditBlog />
      }
  ]
  }
]);

const App = () => {
  return (
    <>
    <RouterProvider router={router} />

    </>
  )
}

export default App
