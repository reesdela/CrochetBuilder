import type { ComponentProps } from 'react'
import styles from './Button.module.css'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'outline' | 'solid' | 'quiet'
}

export function Button({ variant = 'outline', className, ...props }: ButtonProps) {
  return <button type="button" className={[styles.button, styles[variant], className].filter(Boolean).join(' ')} {...props} />
}
