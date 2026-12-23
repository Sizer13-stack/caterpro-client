import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Chat from '@/components/Chat';
import Footer from '@/components/Footer';
export const metadata = { title: 'CaterPro', description: 'Book catering for your events' };
export default function Layout({ children }) {
  return (<html lang="en"><body className="flex min-h-screen flex-col">
    <Navbar /><main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main><Footer /><Chat /><Toaster />
  </body></html>);
}
