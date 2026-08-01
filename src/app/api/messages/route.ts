import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateSlug } from '@/utils/slug'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { senderName, recipientName, textBody, musicUrl } = body

    if (!senderName || !recipientName) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const slug = generateSlug()
    const message = await prisma.message.create({
      data: {
        slug,
        senderName,
        recipientName,
        textBody: textBody || null,
        backgroundMusic: musicUrl || null,
        metadata: {}
      }
    })

    return NextResponse.json({ slug: message.slug })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
