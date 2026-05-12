import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SkillForge – Learn any skill by practicing with real content',
  description: 'Gamified skill learning using real-world content. Practice typing with novels, coding with open source, and more. Earn points, streaks, and achievements.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="22b46492-63f3-44da-8b85-147ca129e41b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
