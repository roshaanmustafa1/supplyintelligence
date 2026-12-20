import { NextResponse } from 'next/server'
import { checkRole } from '@/lib/authorization'
import { updateUser, getUserRole, canManageRole, isRole } from '@/lib/services/user.service'

interface RouteProps {
  params: Promise<{ id: string }>
}

export async function PATCH(request: Request, { params }: RouteProps) {
  const auth = await checkRole('ADMIN')
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.error === 'Insufficient permissions' ? 403 : 401 })
  }

  const { id } = await params
  const isSelf = id === auth.userId

  try {
    const body = await request.json()
    const data: {
      role?: (typeof body)['role']
      isActive?: boolean
      bio?: string | null
      jobTitle?: string | null
    } = {}

    if (body.bio !== undefined) {
      if (body.bio !== null && typeof body.bio !== 'string') {
        return NextResponse.json({ error: 'Invalid bio' }, { status: 400 })
      }
      data.bio = typeof body.bio === 'string' ? body.bio.trim().slice(0, 600) || null : null
    }
    if (body.jobTitle !== undefined) {
      if (body.jobTitle !== null && typeof body.jobTitle !== 'string') {
        return NextResponse.json({ error: 'Invalid job title' }, { status: 400 })
      }
      data.jobTitle =
        typeof body.jobTitle === 'string' ? body.jobTitle.trim().slice(0, 120) || null : null
    }

    // Users may edit their own public author profile (bio/job title) here,
    // but role and status changes on one's own account stay blocked.
    if (isSelf && (body.role !== undefined || body.isActive !== undefined)) {
      return NextResponse.json({ error: 'You cannot modify your own account here' }, { status: 400 })
    }

    if (body.role !== undefined) {
      if (!isRole(body.role)) return NextResponse.json({ error: 'Invalid role' }, { status: 400 })
      if (!canManageRole(auth.role, body.role)) {
        return NextResponse.json({ error: 'You cannot assign that role' }, { status: 403 })
      }
      data.role = body.role
    }
    if (body.isActive !== undefined) {
      if (typeof body.isActive !== 'boolean') return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
      data.isActive = body.isActive
    }
    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: 'Nothing to update' }, { status: 400 })
    }

    const target = await getUserRole(id)
    if (!target) return NextResponse.json({ error: 'User not found' }, { status: 404 })
    if (!canManageRole(auth.role, target.role)) {
      return NextResponse.json({ error: 'You cannot modify this user' }, { status: 403 })
    }

    return NextResponse.json(await updateUser(id, data))
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 })
  }
}
