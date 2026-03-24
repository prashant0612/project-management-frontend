import '../globals.css';
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast' 
import { AuthProvider } from '../context/AuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'VistaFlow - Internal Workflow Management',
  description: 'Manage your team projects and tasks efficiently',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
          <Toaster position="top-right" />
        </AuthProvider>
      </body>
    </html>
  )
}