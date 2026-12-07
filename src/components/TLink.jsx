import { Link } from 'react-router'
import { useApp } from '../lib/context'

/** Router link that plays the page transition. */
export default function TLink({ to, onClick, children, ...props }) {
  const { go } = useApp()

  const handle = (event) => {
    onClick?.(event)
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    go(to)
  }

  return (
    <Link to={to} onClick={handle} {...props}>
      {children}
    </Link>
  )
}
