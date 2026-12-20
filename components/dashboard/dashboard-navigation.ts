import {
  LayoutDashboard, FileText, Layers, FolderTree, Tags, Image, Sparkles,
  Bot, Cpu, BarChart3, SearchCode, Users, Settings, Mail,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { hasRole, type Role } from '@/lib/roles'

interface DashboardNavItem {
  title: string
  href: string
  icon: LucideIcon
  badge?: string
  /**
   * Minimum role that should see this item. Hiding is only a UX
   * measure; the page itself enforces access server-side.
   */
  minRole?: Role
}

interface DashboardNavSection {
  title: string
  tab: string
  items: DashboardNavItem[]
}

export const dashboardNavigation: DashboardNavSection[] = [
  { title: 'OVERVIEW', tab: 'Overview', items: [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  ] },
  { title: 'CONTENT & EDITORIAL', tab: 'Content', items: [
    { title: 'Articles', href: '/dashboard/articles', icon: FileText },
    { title: 'Artifacts & Templates', href: '/dashboard/artifacts', icon: Layers },
    { title: 'Categories', href: '/dashboard/categories', icon: FolderTree },
    { title: 'Tags', href: '/dashboard/tags', icon: Tags },
    { title: 'Media Library', href: '/dashboard/media', icon: Image },
    { title: 'Contact Inquiries', href: '/dashboard/inquiries', icon: Mail, minRole: 'ADMIN' },
    { title: 'Newsletter Subscribers', href: '/dashboard/subscribers', icon: Users, minRole: 'ADMIN' },
  ] },
  { title: 'AI & AUTOMATION', tab: 'AI & Automation', items: [
    { title: 'AI Content Studio', href: '/dashboard/ai-studio', icon: Sparkles, badge: 'AI STUDIO' },
    { title: 'Autonomous Agents', href: '/dashboard/ai-agents', icon: Bot, badge: '7 READY' },
    { title: 'Automation Rules', href: '/dashboard/automation', icon: Cpu },
  ] },
  { title: 'PERFORMANCE & SEO', tab: 'Performance', items: [
    { title: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { title: 'SEO Intelligence', href: '/dashboard/seo', icon: SearchCode },
  ] },
  { title: 'SYSTEM & GOVERNANCE', tab: 'System', items: [
    { title: 'User Management', href: '/dashboard/users', icon: Users, minRole: 'ADMIN' },
    { title: 'Settings', href: '/dashboard/settings', icon: Settings },
  ] },
]

export function isDashboardRouteActive(pathname: string, href: string) {
  return href === '/dashboard'
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`)
}

/**
 * Navigation sections visible to the given role. Items with a minRole
 * above the user's role are hidden, and sections left empty are dropped.
 */
export function getVisibleNavigation(role: string | null | undefined): DashboardNavSection[] {
  return dashboardNavigation
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => !item.minRole || hasRole(role, item.minRole)),
    }))
    .filter((section) => section.items.length > 0)
}
