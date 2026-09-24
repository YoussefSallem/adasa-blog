import { Outlet } from 'react-router-dom';
import Hero from '../hero/Hero';
import Navbar from '../navbar/Navbar';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Hero />

      <main>
        <Outlet />
      </main>
    </>
  );
}
