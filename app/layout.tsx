import type { Remix } from '@remix-run/dom'

import { routes } from '../routes.ts'
// import { getCurrentUser } from './utils/context.ts'
// import type { User } from './models/users.ts'
export function Document({
  title = 'Subsurface Web',
  children,
}: {
  title?: string
  children?: Remix.RemixNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <script type="module" async src={routes.assets.href({ path: 'entry.js' })} />
        <link type="text/css" rel="stylesheet" href={routes.styles.href({ path: 'output.css' })} />
      </head>
      <body>{children}</body>
    </html>
  )
}

export function Layout({ children }: { children?: Remix.RemixNode }) {
  // let user: User | null = null
  try {
    // user = getCurrentUser()
  }
  catch {
    // user not authenticated
  }

  return (
    <Document>
      <header>
          <h1>
            <a href={routes.home.href()}>SubSurface Web</a>
          </h1>
          <nav>
            <a href={routes.home.href()}>Home</a>
            {/*
            user ? (
              <>
                <a href={routes.account.index.href()}>Account</a>
                {user.role === 'admin' ? <a href={routes.admin.index.href()}>Admin</a> : null}
                <form
                  method="POST"
                  action={routes.auth.logout.href()}
                  style={{ display: 'inline' }}
                >
                  <button
                    type="submit"
                    className="btn btn-secondary"
                    style={{ marginLeft: '1rem' }}
                  >
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <>
                <a href={routes.auth.login.index.href()}>Login</a>
                <a href={routes.auth.register.index.href()}>Register</a>
              </>
            ) */}
          </nav>
      </header>
      <main>
        {children}
      </main>
      <footer>
          <p>
            &copy;
            {new Date().getFullYear()}
            {' '}
            Built with Remix.
          </p>
      </footer>
    </Document>
  )
}
