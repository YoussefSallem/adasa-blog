import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Error from './pages/error/Error';
import Home from './pages/home/Home';
import About from './pages/about/About';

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
    ],
  },
]);

export default router;
