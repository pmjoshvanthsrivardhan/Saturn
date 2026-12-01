'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Bot } from 'lucide-react'

export default function AIPage() {
  return (
    <main className="min-h-screen bg-black pt-24 pb-20 flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-violet-500/40">
          <Bot className="w-10 h-10 text-white" />
        </div>
        <span className="inline-block text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-4">SATURN AI</span>
        <h1 className="font-heading font-extrabold text-white text-4xl mb-4">Your Digital Assistant</h1>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          SATURN AI is your intelligent guide to the SATURN platform. Ask anything about our services, get recommendations, and start building your digital universe.
        </p>
        <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6 text-left mb-8">
          <p className="text-violet-300 font-medium mb-4">💬 SATURN AI can help you:</p>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              'Understand SATURN\'s services and departments',
              'Choose the right digital solution for your business',
              'Learn about restaurant QR menus and dashboards',
              'Explore retail and business digitalisation options',
              'Get guidance on custom digital solutions',
              'Start your project enquiry',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-gray-500 text-sm mb-6">
          👇 Look for the floating <strong className="text-violet-400">SATURN AI</strong> button in the bottom-right corner of any page to start chatting.
        </p>
        <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300 shadow-xl shadow-violet-500/30">
          Or Contact Us Directly
        </Link>
      </motion.div>
    </main>
  )
}
