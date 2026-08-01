'use client'
import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import html2canvas from 'html2canvas'

type MessageData = {
  id: string
  senderName: string
  recipientName: string
  textBody?: string
  backgroundMusic?: string
  media?: any
}

export default function ViewPage() {
  const pathname = usePathname()
  const slug = pathname?.split('/').pop() || ''
  const [data, setData] = useState<MessageData | null>(null)
  const [loading, setLoading] = useState(true)
  const [heartTapped, setHeartTapped] = useState(false)

  useEffect(() => {
    if (!slug) return
    fetch(`/api/messages/${slug}`)
      .then(r => r.json())
      .then(d => setData(d))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [slug])

  async function handleSnapshot() {
    const el = document.getElementById('cinematic-root')
    if (!el) return
    const canvas = await html2canvas(el)
    const dataUrl = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `ghaneli-${slug}.png`
    a.click()
  }

  if (loading) return <div className="glass p-6">جارٍ التحميل...</div>
  if (!data) return <div className="glass p-6">الرسالة غير موجودة</div>

  return (
    <div id="cinematic-root" className="w-full min-h-[640px] relative overflow-hidden rounded-3xl">
      {/* cinematic background & lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0f] to-[#07060a] -z-10" />
      <div className="p-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="glass p-6 rounded-xl">
            <h3 className="text-xl font-bold">مرحباً {data.recipientName}!</h3>
            <p className="mt-2">{data.senderName} أرسل لك رسالة سينمائية</p>

            <div className="mt-6">
              <div className="p-4 bg-white/5 rounded-md">
                <p className="whitespace-pre-line">{data.textBody}</p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={() => setHeartTapped(true)} className="px-4 py-2 bg-accent rounded-md">اضغط القلب ❤️</button>
              <button onClick={handleSnapshot} className="px-4 py-2 border rounded-md">حفظ الصورة</button>
            </div>

            {heartTapped && (
              <div className="mt-4 p-4 bg-gradient-to-r from-primary-500 to-accent rounded-md">
                <h4 className="text-lg font-semibold">يا سلام! أحبك كثيراً 💕</h4>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
