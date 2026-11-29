import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { AvenueIcon } from '@/components/AvenueIcon'
import { PersonCard } from '@/components/PersonCard'
import { asDoc, getPayloadClient, image } from '@/lib/payload'

const ARCHIVE_TERMS = 4

/** /team (current term) and /team/[term] (any past term), plus the past-heads archive. */
export async function TeamView({ termSlug }: { termSlug?: string }) {
  const payload = await getPayloadClient()
  const [terms, avenues, allHeads, presidents] = await Promise.all([
    payload.find({ collection: 'terms', sort: '-startDate', depth: 0, limit: 50 }),
    payload.find({ collection: 'avenues', sort: 'order', depth: 0, limit: 50 }),
    payload.find({ collection: 'appointments', where: { group: { equals: 'avenueHead' } }, depth: 1, limit: 1000 }),
    payload.find({
      collection: 'appointments',
      where: { and: [{ group: { equals: 'executive' } }, { title: { equals: 'President' } }] },
      depth: 2,
      limit: 100,
    }),
  ])

  const current = terms.docs.find((t) => t.isCurrent) ?? terms.docs[0]
  const term = termSlug ? terms.docs.find((t) => t.slug === termSlug) : current
  if (termSlug && !term) notFound()

  const appointments = term
    ? await payload.find({ collection: 'appointments', where: { term: { equals: term.id } }, sort: 'order', depth: 2, limit: 200 })
    : { docs: [] }

  const avenueOrder = new Map(avenues.docs.map((a) => [a.id, a.order ?? 99]))
  const exec = appointments.docs.filter((a) => a.group === 'executive')
  const heads = appointments.docs
    .filter((a) => a.group === 'avenueHead')
    .sort((a, b) => (avenueOrder.get(asDoc(a.avenue)?.id ?? 0) ?? 99) - (avenueOrder.get(asDoc(b.avenue)?.id ?? 0) ?? 99))

  // Past-heads archive: avenues × latest terms.
  const archiveTerms = terms.docs.slice(0, ARCHIVE_TERMS)
  const memberName = (id: number | string | undefined, termId: number) => {
    const hit = allHeads.docs.find((a) => asDoc(a.avenue)?.id === id && asDoc(a.term)?.id === termId)
    return asDoc(hit?.member)?.name
  }
  const termOrder = new Map(terms.docs.map((t, i) => [t.id, i]))
  const presidentList = presidents.docs
    .map((p) => ({ p, term: asDoc(p.term), member: asDoc(p.member) }))
    .filter((x) => x.member)
    .sort((a, b) => (termOrder.get(a.term?.id ?? 0) ?? 99) - (termOrder.get(b.term?.id ?? 0) ?? 99))

  return (
    <>
      <section className="bg-spotlights">
        <div className="container-px flex flex-col items-center gap-4 pb-10 pt-20 text-center">
          <span className="text-sm font-bold tracking-wide">
            #<span className="text-px-yellow">PAHASARA</span>UCSC
          </span>
          <h1 className="font-display text-[clamp(64px,11vw,150px)] leading-[0.9] text-px-cream">TEAM PAHASARA</h1>
          {term && <span className="text-outline font-display text-[clamp(36px,5vw,64px)] tracking-wider">{term.label}</span>}
          <p className="max-w-xl text-lg text-px-muted">
            The people leading Pahasara, and every avenue head who came before them.
          </p>
          <nav aria-label="Choose a term" className="mt-2 flex flex-wrap justify-center gap-2">
            {terms.docs.map((t) => (
              <Link
                key={t.id}
                href={t.id === current?.id ? '/team' : `/team/${t.slug}`}
                aria-current={t.id === term?.id ? 'page' : undefined}
                className="flex min-h-11 items-center rounded-full border border-px-cream/30 px-4 font-display text-lg tracking-wide text-px-cream aria-[current=page]:border-px-yellow aria-[current=page]:bg-px-yellow aria-[current=page]:text-px-black"
              >
                {t.label}
                {t.isCurrent ? ' · CURRENT' : ''}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {exec.length > 0 && (
        <section aria-labelledby="exec-h" className="container-px flex flex-col gap-8 py-10">
          <h2 id="exec-h" className="text-outline text-center font-display text-[clamp(26px,3vw,40px)] tracking-wide">
            LEADING WITH VISION &amp; DRIVING PAHASARA FORWARD
          </h2>
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {exec.map((a) => {
              const m = asDoc(a.member)
              return m ? (
                <li key={a.id}>
                  <PersonCard name={m.name} role={a.title ?? ''} photo={image(m.photo, 'card')} />
                </li>
              ) : null
            })}
          </ul>
        </section>
      )}

      <section aria-labelledby="heads-h" className="container-px flex flex-col gap-8 py-14">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">AVENUE HEADS</span>
          <h2 id="heads-h" className="font-display text-[clamp(44px,6vw,80px)] leading-none text-px-cream">
            {term?.isCurrent ? 'THIS YEAR' : term?.label}
          </h2>
        </div>
        {heads.length ? (
          <ul className="mx-auto grid w-full max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {heads.map((a) => {
              const m = asDoc(a.member)
              const av = asDoc(a.avenue)
              return m ? (
                <li key={a.id}>
                  <PersonCard
                    name={m.name}
                    role={av?.name ?? 'Avenue head'}
                    photo={image(m.photo, 'card')}
                    href={av ? `/avenues/${av.slug}` : undefined}
                  />
                </li>
              ) : null
            })}
          </ul>
        ) : (
          <p className="text-center text-px-muted">Avenue heads for this term haven&apos;t been added yet.</p>
        )}
      </section>

      <section aria-labelledby="archive-h" className="container-px flex flex-col gap-6 py-14">
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold tracking-[0.25em] text-px-yellow">HALL OF HEADS</span>
          <h2 id="archive-h" className="font-display text-[clamp(40px,5vw,64px)] leading-none text-px-cream">
            PAST AVENUE HEADS
          </h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-px-cream/15">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead className="bg-px-surface text-xs font-bold tracking-[0.15em] text-px-muted">
              <tr>
                <th scope="col" className="px-4 py-3.5">AVENUE</th>
                {archiveTerms.map((t) => (
                  <th key={t.id} scope="col" className="px-4 py-3.5">
                    {t.label}
                    {t.isCurrent ? ' · CURRENT' : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {avenues.docs.map((av) => (
                <tr key={av.id} className="border-t border-px-cream/10">
                  <th scope="row" className="px-4 py-3">
                    <Link href={`/avenues/${av.slug}`} className="flex items-center gap-2.5 font-bold hover:text-px-yellow">
                      <AvenueIcon icon={av.icon} size={28} />
                      {av.name}
                    </Link>
                  </th>
                  {archiveTerms.map((t) => {
                    const name = memberName(av.id, t.id)
                    return (
                      <td key={t.id} className={`px-4 py-3 ${name ? 'font-semibold text-px-cream' : 'text-px-muted/60'}`}>
                        {name ?? '—'}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {presidentList.length > 0 && (
        <section aria-labelledby="pres-h" className="container-px flex flex-col gap-6 pb-20 pt-6">
          <h2 id="pres-h" className="font-display text-[clamp(40px,5vw,64px)] leading-none text-px-cream">
            PRESIDENTS
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {presidentList.map(({ p, term: t, member }) => {
              const photo = image(member!.photo, 'thumbnail')
              return (
                <li key={p.id} className="flex items-center gap-4 rounded-2xl border border-px-cream/10 bg-px-surface p-4">
                  <span className="relative size-[72px] shrink-0 overflow-hidden rounded-2xl bg-px-cream">
                    {photo && <Image src={photo.src} alt="" fill sizes="72px" className="object-cover object-top" />}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-display text-xl uppercase leading-tight text-px-cream">{member!.name}</span>
                    <span className="text-sm text-px-muted">
                      {t?.label}
                      {t?.isCurrent ? ' · current' : ''}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </>
  )
}
