import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'
import NavbarComponent from './components/Navbar'

export const metadata = {
  title: 'Fake Store App',
  description: 'Next.js + Bootstrap demo',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavbarComponent />
        <main>{children}</main>
      </body>
    </html>
  )
}
