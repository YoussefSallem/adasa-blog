import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Error from './pages/error/Error';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Blog from './pages/blog/Blog';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/blog',
        element: <Blog />,
      },
    ],
  },
]);

export default router;
