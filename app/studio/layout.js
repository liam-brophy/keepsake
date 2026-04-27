/**
 * Studio gets its own layout so it bypasses the root layout's
 * Header/Footer and renders full-screen.
 */
export const metadata = { title: 'Keepsake Studio' }

export default function StudioLayout({ children }) {
  return children
}
