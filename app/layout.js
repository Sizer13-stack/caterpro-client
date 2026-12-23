import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Chat from '@/components/Chat';
import Footer from '@/components/Footer';
export const metadata = { title: { default: 'CaterPro', template: '%s | CaterPro' }, description: 'Book catering for your events', icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍽</text></svg>" } };
export default function Layout({ children }) {
  return (<html lang="en"><body className="flex min-h-screen flex-col">
    <Navbar /><main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main><Footer /><Chat /><Toaster />
  </body></html>);
}
