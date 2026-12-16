import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/app/_libs/prisma'

// 管理者が指定した期間のシフト一覧を取得するAPI
export const GET = async (request: NextRequest) => {
  const { searchParams } = new URL(request.url)
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  
  if (!from || !to) {
    return NextResponse.json(
      { message: 'from と to を指定してください'},
      { status: 400 },
    )
  }
  
  const shifts = await prisma.shift.findMany({
    where: {
      deletedAt: null,
      workDate: {
        gte: new Date(from),
        lte: new Date(to),
      },
    },
    orderBy: {
      workDate: 'asc',
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  })

  return NextResponse.json({ shifts })
}

