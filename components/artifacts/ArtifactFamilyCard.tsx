'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Download,
  Star,
  Loader2,
  Eye,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ArtifactPreviewModal } from '@/components/artifacts/ArtifactPreviewModal'
import { ResourceThumbnail } from '@/components/artifacts/ResourceThumbnail'
import { FormatLogo } from '@/components/artifacts/FormatLogo'
import { formatBytes, formatResourceDate } from '@/lib/resource-utils'
import type {
  ArtifactFamilyGroup,
  ArtifactFamilyVariant,
} from '@/lib/artifact-families'

interface ArtifactFamilyCardProps {
  family: ArtifactFamilyGroup
}

const previewBackdrop: Record<string, string> = {
  xlsx: 'from-emerald-950 to-slate-900',
  docx: 'from-sky-950 to-slate-900',
  pdf: 'from-rose-950 to-slate-900',
  other: 'from-slate-800 to-slate-900',
}

export function ArtifactFamilyCard({ family }: ArtifactFamilyCardProps) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const representative = family.representative
  const primaryCategory = family.categories[0]
  const representativeVariant = family.variants[0]
  const versionString = representative.currentVersion
    ? `v${representative.currentVersion.version}`
    : 'v1.0.0'

  const handleDownload = async (
    e: React.MouseEvent,
    variant: ArtifactFamilyVariant,
  ) => {
    e.preventDefault()
    e.stopPropagation()
    setDownloadingId(variant.resource.id)
    setDownloadError(null)

    try {
      const response = await fetch(`/api/resources/${variant.resource.id}/download`)
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Download failed. Please try again.')
      }

      // Extract filename from response headers or fallback
      const disposition = response.headers.get('content-disposition')
      let filename =
        variant.resource.primaryFile?.originalFilename ||
        `${variant.resource.slug}${variant.formatInfo.extension.toLowerCase()}`
      if (disposition && disposition.includes('filename=')) {
        const match = disposition.match(/filename="?([^"]+)"?/)
        if (match?.[1]) filename = match[1]
      }

      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = downloadUrl
      a.download = filename
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(downloadUrl)
      document.body.removeChild(a)
    } catch (err: unknown) {
      setDownloadError(err instanceof Error ? err.message : 'Download failed')
    } finally {
      setDownloadingId(null)
    }
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-linear-to-b from-slate-900 to-slate-950 text-slate-200 shadow-lg shadow-slate-950/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-950/40 focus-within:ring-2 focus-within:ring-sky-400/60">
      {/* Header: format logos + available editions */}
      <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center -space-x-1.5">
            {[...new Set(family.formats)].map((formatKey) => (
              <FormatLogo key={formatKey} format={formatKey} />
            ))}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {[
                ...new Map(
                  family.variants.map((variant) => [
                    variant.formatKey,
                    variant.formatInfo.label,
                  ]),
                ).values(),
              ].join(' · ')}
            </p>
            <p className="text-xs text-slate-400">
              {new Set(family.formats).size}{' '}
              {new Set(family.formats).size === 1 ? 'format' : 'formats'} ·{' '}
              {versionString}
            </p>
          </div>
        </div>

        {family.isFeatured && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
            <Star className="size-3 fill-current" />
            Featured
          </span>
        )}
      </div>

      {/* Preview window */}
      <div
        className={cn(
          'relative z-10 mx-5 mt-4 flex h-44 items-start justify-center overflow-hidden rounded-xl border border-white/10 bg-linear-to-b pt-5 sm:mx-6',
          previewBackdrop[representativeVariant.formatKey]
        )}
      >
        {representative.primaryFile ? (
          <ResourceThumbnail
            size="lg"
            previewBase="/api/resources"
            resourceId={representative.id}
            title={family.title}
            file={representative.primaryFile}
            onOpen={() => setIsPreviewOpen(true)}
          />
        ) : (
          <div className="flex size-full items-center justify-center text-sm text-slate-500">No file attached</div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
        {primaryCategory && (
          <span className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-400">
            {primaryCategory.name}
          </span>
        )}

        <h3 className="font-heading text-lg font-bold leading-snug text-white transition-colors group-hover:text-sky-300 line-clamp-2">
          <Link
            href={`/artifacts/${family.familySlug}`}
            className="rounded-xs focus-visible:outline-none after:absolute after:inset-0 after:z-0 after:content-['']"
          >
            {family.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-2">
          {family.description || 'Comprehensive supply chain practitioner resource with structured templates, formulas, and guidance.'}
        </p>

        {/* Stats */}
        <dl className="mt-4 grid grid-cols-2 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/5 text-center">
          <div className="px-3 py-2">
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Downloads</dt>
            <dd className="text-sm font-semibold text-white">{family.downloadCount.toLocaleString('en-US')}</dd>
          </div>
          <div className="px-3 py-2">
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Updated</dt>
            <dd className="text-sm font-semibold text-white">{formatResourceDate(family.updatedAt)}</dd>
          </div>
        </dl>

        {downloadError && (
          <div role="alert" className="mt-3 rounded-lg border border-rose-400/20 bg-rose-500/10 p-2.5 text-xs text-rose-300">
            {downloadError}
          </div>
        )}

        {/* Actions (above the stretched title link so they stay clickable) */}
        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-5">
          {family.variants.map((variant) => {
            const isDownloading = downloadingId === variant.resource.id
            return (
              <button
                key={variant.resource.id}
                type="button"
                onClick={(e) => handleDownload(e, variant)}
                disabled={isDownloading}
                aria-label={`Download ${family.title} (${variant.formatInfo.label})`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-sky px-3 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-sky-hover disabled:opacity-50"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Downloading...</span>
                  </>
                ) : (
                  <>
                    <Download className="size-4" />
                    <span>
                      {variant.formatInfo.extension.replace('.', '')}
                      {variant.resource.primaryFile
                        ? ` · ${formatBytes(variant.resource.primaryFile.fileSize)}`
                        : ''}
                    </span>
                  </>
                )}
              </button>
            )
          })}

          {representative.files.length > 0 && (
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              aria-label={`Preview ${family.title}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <Eye className="size-4" />
              <span>Preview</span>
            </button>
          )}
        </div>
      </div>

      {isPreviewOpen && (
        <ArtifactPreviewModal
          resource={representative}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}
    </article>
  )
}
