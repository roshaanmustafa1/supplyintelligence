import Image, { type ImageProps } from 'next/image'
import imageMetadata from '@/data/article-image-metadata.json'
import { cn } from '@/lib/utils'

type ArticleImageProps = Omit<ImageProps, 'width' | 'height'>

export function ArticleImage({ src, fill, className, ...props }: ArticleImageProps) {
  const dimensions = typeof src === 'string'
    ? (imageMetadata as Record<string, { width: number; height: number }>)[src]
    : undefined

  // Uploaded images live under /uploads/ and are already WebP. The production
  // image optimiser (sharp) rejects some cwebp-produced files as "not a valid
  // image", so serve uploads directly instead of optimising them.
  const skipOptimiser =
    typeof src === 'string' && src.startsWith('/uploads/')

  return (
    <Image
      {...props}
      src={src}
      fill={fill}
      unoptimized={skipOptimiser}
      {...(!fill && { width: dimensions?.width || 1280, height: dimensions?.height || 720 })}
      className={cn(fill ? 'object-contain' : 'block h-auto w-full', className)}
    />
  )
}
