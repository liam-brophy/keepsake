import { getAllPortfolioPieces } from '@/lib/sanity/queries'
import ProjectsGrid from '@/components/ProjectsGrid/ProjectsGrid'
import styles from './page.module.css'

export const metadata = { title: 'Projects — Keepsake' }

export default async function ProjectsPage() {
  const pieces = await getAllPortfolioPieces()

  return (
    <div className={styles.page}>
      <ProjectsGrid pieces={pieces} />
    </div>
  )
}
