import { formAction, route } from '@remix-run/fetch-router'

// see https://github.com/remix-run/remix/blob/main/demos/bookstore/routes.ts

export const routes = route({
  assets: '/assets/*path',
  images: '/images/*path',
  styles: '/styles/*path',

  home: '/',
  dive: {
    index: '/dives/',
    upload: formAction('/dive/upload'),
  },
  // Fragments
  /* fragments: {
    diveUpload: '/dive/upload',
  }, */
})
