import Image from 'next/image'
import styles from './RisoImage.module.css'

/**
 * RisoImage wraps next/image with an optional CSS duotone/color overlay.
 *
 * Props:
 *   src, alt, width, height  — passed to next/image
 *   overlay  — CSS color string, activates the duotone overlay when set
 *              e.g. overlay="var(--color-accent-1)"
 *   mix      — CSS mix-blend-mode for the overlay (default: "multiply")
 *   className — additional class on the wrapper
 *   fill     — if true, uses next/image fill mode (requires positioned parent)
 */
export default function RisoImage({
  src,
  alt,
  width,
  height,
  overlay,
  mix = 'multiply',
  className = '',
  fill = false,
  ...rest
}) {
  return (
    <span
      className={`${styles.wrapper} ${className}`}
      style={overlay ? { '--riso-overlay': overlay, '--riso-mix': mix } : undefined}
      data-overlay={overlay ? 'true' : undefined}
    >
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        className={styles.image}
        {...rest}
      />
    </span>
  )
}
