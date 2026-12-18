import { cx } from '../../lib/cx.js'

// variant: 'primary' (filled; brand color on light sections, accent color on dark ones) or 'ghost' (outlined).
// size: 'sm', 'md' or 'lg'. With `href` it renders a link, otherwise a button (pass type="submit" in forms).
const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md text-center font-semibold transition duration-150 hover:-translate-y-px hover:shadow-md disabled:opacity-60 motion-reduce:transition-none motion-reduce:hover:translate-y-0'
const VARIANTS = {
  primary: 'bg-btn text-btn-ink',
  ghost: 'border-[1.5px] border-line-strong bg-transparent text-ink',
}
const SIZES = { sm: 'min-h-11 px-4 text-sm', md: 'min-h-12 px-6', lg: 'min-h-14 px-7' }

export default function Button({ href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const cls = cx(BASE, VARIANTS[variant], SIZES[size], className)
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
