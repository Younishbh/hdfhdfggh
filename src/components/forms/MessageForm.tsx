'use client'
import React, { useState } from 'react'
import { generateSlug } from '../../utils/slug'

export default function MessageForm() {
  const [senderName, setSenderName] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [textBody, setTextBody] = useState('')
  const [musicUrl, setMusicUrl] = useState('')
  const [creating, setCreating] = useState(false)
  const [resultUrl, setResultUrl] = useState<string | null>(null)

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setCreating(true)
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName,
          recipientName,
          textBody,
          musicUrl
        })
      })
      const data = await res.json()
      if (res.ok) {
        setResultUrl(`${process.env.NEXT_PUBLIC_SITE_URL}/view/${data.slug}`)
      } else {
        alert(data.error || 'خطأ أثناء الإنشاء')
      }
    } catch (err) {
      console.error(err)
      alert('Network error')
    } finally {
      setCreating(false)
    }
  }

  return (
    <form onSubmit={handleCreate} className="flex flex-col gap-4">
      <input required value={senderName} onChange={e => setSenderName(e.target.value)} placeholder="اسم المرسل" className="p-3 rounded-md bg-white/5" />
      <input required value={recipientName} onChange={e => setRecipientName(e.target.value)} placeholder="اسم المستلم" className="p-3 rounded-md bg-white/5" />
      <textarea value={textBody} onChange={e => setTextBody(e.target.value)} placeholder="اكتب رسالتك..." className="p-3 rounded-md bg-white/5 min-h-[120px]" />
      <input value={musicUrl} onChange={e => setMusicUrl(e.target.value)} placeholder="رابط يوتيوب أو ساوند كلاود (اختياري)" className="p-3 rounded-md bg-white/5" />
      <div className="flex gap-3 items-center">
        <button type="submit" className="px-5 py-3 bg-primary-500 rounded-md" disabled={creating}>{creating ? 'جارٍ الإنشاء...' : 'إنشاء رابط'}</button>
        <button type="button" onClick={() => {
          setSenderName('Younis')
          setRecipientName('حبيبي')
          setTextBody('أحبك كثيراً، افتح هذه الرسالة عندما تشعر بالحنين ❤')
          setMusicUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ')
        }} className="px-4 py-2 border rounded-md">مثال</button>
      </div>

      {resultUrl && (
        <div className="mt-4 p-3 bg-white/3 rounded-md">
          <p className="text-sm">رابط الرسالة (انسخه وشاركه):</p>
          <input className="bg-transparent w-full p-2" value={resultUrl} readOnly />
        </div>
      )}
    </form>
  )
}
