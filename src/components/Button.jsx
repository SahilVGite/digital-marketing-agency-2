import Magnetic from './Magnetic'
import TLink from './TLink'

const variants = {
  lime: 'bg-lime text-ink',
  dark: 'bg-ink text-paper',
  outline: 'border border-current',
}

const fills = { lime: 'bg-paper', dark: 'bg-violet', outline: 'bg-violet' }

/** Pill button with a rising fill and rolling label. Renders a link when `to` is set. */
export default function Button({ to, children, variant = 'lime', className = '', ...props }) {
  const Tag = to ? TLink : 'button'

  return (
    <Magnetic>
      <Tag
        {...(to ? { to } : { type: 'button' })}
        className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-bold tracking-wide uppercase ${variants[variant]} ${className}`}
        {...props}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 translate-y-full rounded-[50%] transition-[translate,border-radius] duration-500 ease-out group-hover:translate-y-0 group-hover:rounded-none ${fills[variant]}`}
        />
        <span className="relative block h-5 overflow-hidden leading-5">
          <span className="block transition-transform duration-500 group-hover:-translate-y-5">
            <span className="block">{children}</span>
            <span aria-hidden="true" className="block">
              {children}
            </span>
          </span>
        </span>
        <span aria-hidden="true" className="relative transition-transform duration-500 group-hover:rotate-45">
          ↗
        </span>
      </Tag>
    </Magnetic>
  )
}
