import { route, formAction, resources } from '@remix-run/fetch-router'

// see https://github.com/remix-run/remix/blob/main/demos/bookstore/routes.ts

export let routes = route({
 assets: '/assets/*path',
  images: '/images/*path',
  
  home: '/',
  dive: {
    upload: formAction('/dive/upload'), 
  },
    // Fragments
  /*fragments: {
    diveUpload: '/dive/upload',
  },*/
})