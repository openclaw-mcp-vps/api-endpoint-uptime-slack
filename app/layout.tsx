import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Uptime Monitor — Slack Alerts When Your APIs Go Down',
  description: 'Monitor API endpoints every 30 seconds and get intelligent Slack notifications with response time trends and error details.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="365ce4a8-c390-49cd-a207-78538b3cffe7"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
