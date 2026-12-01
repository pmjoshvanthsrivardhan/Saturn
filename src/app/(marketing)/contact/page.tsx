'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle, Mail, Phone, MessageSquare } from 'lucide-react'

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(7, 'Phone number required'),
  businessName: z.string().min(1, 'Business name required'),
  industry: z.string().min(1, 'Please select your industry'),
  serviceType: z.string().min(1, 'Please select a service'),
  description: z.string().min(20, 'Please describe your project (min 20 chars)'),
})
type FormData = z.infer<typeof schema>

const industries = [
  'Restaurant & Food',
  'Retail & Shopping',
  'Corporate Office',
  'Healthcare',
  'Education',
  'Real Estate',
  'Beauty & Wellness',
  'Fitness & Sports',
  'Technology',
  'Finance',
  'Other',
]

const services = [
  { value: 'web', label: 'SATURN Web — Website Development' },
  { value: 'restaurants', label: 'SATURN Restaurants — QR Menu & Dashboard' },
  { value: 'retail', label: 'SATURN Retail — Digital Product Catalogue' },
  { value: 'business', label: 'SATURN Business — Make Office Online' },
  { value: 'custom', label: 'SATURN Custom — Custom Digital Solution' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Submission failed')
      setSubmitted(true)
      reset()
    } catch {
      setError('Something went wrong. Please try again or email us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 text-sm focus:outline-none focus:border-violet-500 focus:bg-white/[0.06] transition-all duration-200'
  const labelClass = 'block text-xs font-semibold tracking-wide text-gray-400 uppercase mb-2'
  const errorClass = 'text-red-400 text-xs mt-1.5'

  return (
    <main className="min-h-screen bg-black pt-24 pb-20">
      {/* Hero */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-black to-black" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-violet-600/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-6">
              Get in Touch
            </span>
            <h1
              className="font-heading font-extrabold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
            >
              LET'S BUILD YOUR{' '}
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                UNIVERSE.
              </span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Tell us about your business and we'll craft the perfect digital
              solution. Every great digital journey starts with one conversation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <h3 className="font-heading font-bold text-white text-lg mb-6">
                Why SATURN?
              </h3>
              {[
                'Premium quality digital solutions',
                'Complete business digitalization',
                'Dedicated project management',
                'Transparent communication',
                'Post-launch support & updates',
                'Competitive & flexible pricing',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 space-y-4">
              <h3 className="font-heading font-bold text-white text-base mb-4">
                Contact Details
              </h3>
              <a href="mailto:hello@saturn.digital" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-violet-400" />
                </div>
                hello@saturn.digital
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-violet-400" />
                </div>
                +1 (234) 567-890
              </a>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-violet-400" />
                </div>
                Or use SATURN AI — bottom right
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            {submitted ? (
              <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="font-heading font-bold text-white text-2xl mb-3">
                  Enquiry Sent!
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Thank you for reaching out. The SATURN team will review your
                  enquiry and respond within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-3 rounded-full border border-white/20 text-white text-sm hover:bg-white/5 transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-3xl border border-white/5 bg-white/[0.02] p-8 lg:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input {...register('fullName')} placeholder="Your full name" className={inputClass} />
                    {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input {...register('email')} type="email" placeholder="you@company.com" className={inputClass} />
                    {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number</label>
                    <input {...register('phone')} placeholder="+1 (234) 567-890" className={inputClass} />
                    {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Business Name</label>
                    <input {...register('businessName')} placeholder="Your business name" className={inputClass} />
                    {errors.businessName && <p className={errorClass}>{errors.businessName.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Industry</label>
                    <select {...register('industry')} className={inputClass + ' cursor-pointer'}>
                      <option value="">Select your industry</option>
                      {industries.map((ind) => (
                        <option key={ind} value={ind} className="bg-[#0d0d1a]">{ind}</option>
                      ))}
                    </select>
                    {errors.industry && <p className={errorClass}>{errors.industry.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>Service Required</label>
                    <select {...register('serviceType')} className={inputClass + ' cursor-pointer'}>
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.value} value={s.value} className="bg-[#0d0d1a]">{s.label}</option>
                      ))}
                    </select>
                    {errors.serviceType && <p className={errorClass}>{errors.serviceType.message}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Project Description</label>
                  <textarea
                    {...register('description')}
                    rows={5}
                    placeholder="Tell us about your business, what you need, and your goals..."
                    className={inputClass + ' resize-none'}
                  />
                  {errors.description && <p className={errorClass}>{errors.description.message}</p>}
                </div>

                {error && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-base hover:from-violet-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-violet-500/30"
                >
                  {submitting ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
