import { getSiteSettings } from '@/lib/sanity/queries'
import styles from './page.module.css'

export const metadata = { title: 'About — Keepsake' }

export default async function AboutPage() {
  const settings = await getSiteSettings()

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>About</h1>

      <div className={styles.body}>
        <p>
          {/* Replace this with a dedicated `about` document in Sanity if needed */}
          Keepsake is a risograph printing studio.
        </p>
      </div>

      {settings?.contactEmail && (
        <p className={styles.contact}>
          Get in touch:{' '}
          <a href={`mailto:${settings.contactEmail}`}>
            {settings.contactEmail}
          </a>
        </p>
      )}

      {settings?.socialLinks?.length > 0 && (
        <ul className={styles.socials}>
          {settings.socialLinks.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
