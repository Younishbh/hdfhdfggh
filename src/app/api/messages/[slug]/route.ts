import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  const { slug } = params
  try {
    const message = await prisma.message.findUnique({ where: { slug } })
    if (!message || message.isDeleted) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    await prisma.message.update({ where: { id: message.id }, data: { viewsCount: { increment: 1 } } })

    return NextResponse.json({
      id: message.id,
      senderName: message.senderName,
      recipientName: message.recipientName,
      textBody: message.textBody,
      backgroundMusic: message.backgroundMusic,
      media: message.media || null,
      letterImage: message.letterImage || null
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
