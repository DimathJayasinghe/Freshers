import type { GlobalConfig } from 'payload'

import { adminsOnly, anyone } from '../access/roles'

/**
 * Site-wide settings, including the homepage hero slideshow.
 * Admins pick the best photos, drag to reorder, and the homepage updates.
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Admin' },
  access: { read: anyone, update: adminsOnly },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Homepage hero',
          fields: [
            {
              name: 'heroSlides',
              label: 'Hero slideshow',
              type: 'array',
              minRows: 1,
              maxRows: 12,
              admin: {
                description:
                  'The full-width photo slideshow at the top of the homepage. Use your best landscape photos (at least 1920px wide). Drag to reorder.',
              },
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                {
                  name: 'caption',
                  type: 'text',
                  localized: true,
                  admin: { description: 'Small label, e.g. the event name. Optional.' },
                },
                {
                  name: 'event',
                  type: 'relationship',
                  relationTo: 'events',
                  admin: { description: 'Optional: clicking the caption opens this event.' },
                },
              ],
            },
            {
              name: 'heroIntervalSeconds',
              label: 'Seconds per slide',
              type: 'number',
              defaultValue: 6,
              min: 3,
              max: 20,
            },
            {
              name: 'heroHeadline',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', localized: true, defaultValue: 'UCSC MEDIA UNIT' },
                { name: 'line1', type: 'text', localized: true, defaultValue: 'We capture' },
                { name: 'line2', type: 'text', localized: true, defaultValue: 'UCSC.' },
                {
                  name: 'body',
                  type: 'textarea',
                  localized: true,
                  defaultValue:
                    'Photography, film, design and stories from every lecture hall, stage and sports ground on Reid Avenue, by the students of UCSC.',
                },
              ],
            },
          ],
        },
        {
          label: 'Live & recruitment',
          fields: [
            {
              name: 'liveStrip',
              type: 'group',
              fields: [
                { name: 'enabled', type: 'checkbox', defaultValue: false },
                { name: 'label', type: 'text', localized: true },
                { name: 'url', type: 'text' },
              ],
            },
            {
              name: 'intake',
              type: 'group',
              fields: [
                { name: 'open', type: 'checkbox', defaultValue: false },
                { name: 'closesAt', type: 'date' },
                { name: 'introSession', type: 'text', localized: true },
                { name: 'applyUrl', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Contact & socials',
          fields: [
            {
              name: 'contact',
              type: 'group',
              fields: [
                { name: 'email', type: 'text', defaultValue: 'pahasara@ucsc.cmb.ac.lk' },
                { name: 'phone', type: 'text', defaultValue: '074 322 4118' },
                { name: 'address', type: 'textarea', defaultValue: 'UCSC Building Complex\n35 Reid Avenue, Colombo 07' },
              ],
            },
            {
              name: 'socials',
              type: 'group',
              fields: [
                { name: 'facebook', type: 'text', defaultValue: 'https://facebook.com/PahasaraUCSC' },
                { name: 'instagram', type: 'text', defaultValue: 'https://www.instagram.com/ucscmedia' },
                { name: 'youtube', type: 'text', defaultValue: 'https://www.youtube.com/@pahasaraucsc' },
                { name: 'linkedin', type: 'text', defaultValue: 'https://www.linkedin.com/company/ucscmedia' },
                { name: 'x', type: 'text', defaultValue: 'https://twitter.com/pahasaraucsc' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
