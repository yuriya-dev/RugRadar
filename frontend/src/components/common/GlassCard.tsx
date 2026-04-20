import { type ReactNode } from 'react'
import clsx from 'clsx'

type GlassCardProps = {
  title?: string
  subtitle?: string
  headerRight?: ReactNode
  className?: string
  contentClassName?: string
  children: ReactNode
}

export function GlassCard({
  title,
  subtitle,
  headerRight,
  className,
  contentClassName,
  children,
}: GlassCardProps) {
  return (
    <section className={clsx('glass-card min-w-0 p-5 sm:p-6', className)}>
      {title || subtitle || headerRight ? (
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title ? (
              <h2 className="font-display text-lg font-semibold text-slate-800 sm:text-xl">
                {title}
              </h2>
            ) : null}
            {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
          </div>
          {headerRight ? <div className="w-full sm:w-auto sm:shrink-0">{headerRight}</div> : null}
        </header>
      ) : null}
      <div className={contentClassName}>{children}</div>
    </section>
  )
}
