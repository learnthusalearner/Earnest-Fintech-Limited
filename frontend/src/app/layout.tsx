import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/index.css';
import { ThemeProvider } from './components/ThemeProvider';
import { Toaster } from './components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Task Management App',
  description: 'Manage your tasks efficiently with our new Next.js dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="light" storageKey="task-app-theme">
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
