import type { Metadata } from 'next'
import { PageHeroBanner } from '@/components/common/PageHeroBanner'
import { Reveal } from '@/components/common/Reveal'
import { UnsubscribeForm } from '@/components/newsletter/UnsubscribeForm'

export const metadata: Metadata = {
  title: 'Unsubscribe',
  description: 'Remove your email address from the Supply Intelligence newsletter list.',
  robots: { index: false, follow: false },
}

export default function UnsubscribePage() {
  return (
    <main id="main-content" className="bg-editorial-canvas">
      <PageHeroBanner
        eyebrow="Newsletter"
        title="Unsubscribe"
        description="Enter the email address you subscribed with and we will remove it from our list immediately."
        breadcrumbs={[{ label: 'Unsubscribe' }]}
      />
      <div className="w-full px-6 py-10 sm:px-10 sm:py-14 lg:px-16 xl:px-24">
        <Reveal>
          <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
            <UnsubscribeForm />
            <p className="mt-6 text-xs leading-relaxed text-slate-500">
              If you subscribed with a different address, repeat the process for that address.
              You can also ask us to delete your data through our contact form, as described in
              our Privacy Policy.
            </p>
          </section>
        </Reveal>
      </div>
    </main>
  )
}
