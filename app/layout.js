import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (15.x Canary)',
  description: 'Test application for React2Shell vulnerability with 15.x canary/pre-release versions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
