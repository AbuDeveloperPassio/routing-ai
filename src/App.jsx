import Header from './components/Header';
import Footer from './components/Footer';

// Import all pages

import { Outlet } from 'react-router-dom';



export default function App() {
 

  return (
    <div className="min-h-screen bg-canvas text-ink antialiased flex flex-col">

      <Header />
      <Outlet/>
      <Footer />
      
    </div>
  );
}
