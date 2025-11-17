import { createRouter } from '@remix-run/fetch-router'
import { logger } from '@remix-run/fetch-router/logger-middleware'

import { routes } from '../routes.ts'

import diveHandler from './dive.tsx'
/* import { storeContext } from './middleware/context.ts'
import { uploadHandler } from './utils/uploads.ts'

import adminHandlers from './admin.tsx'
import accountHandlers from './account.tsx'
import authHandlers from './auth.tsx'
import booksHandlers from './books.tsx'
import cartHandlers from './cart.tsx'
import checkoutHandlers from './checkout.tsx'
import fragmentsHandlers from './fragments.tsx'
import * as marketingHandlers from './marketing.tsx'
import { uploadsHandler } from './uploads.tsx' */
import * as publicHandlers from './public.ts'
import * as staticHandler from './static.tsx'
import { uploadHandler } from './utils/uploads.ts'

export const router = createRouter({ uploadHandler })

// router.use(storeContext)

if (process.env.NODE_ENV === 'development') {
  router.use(logger())
}

router.map(routes.dive, diveHandler)
router.get(routes.assets, publicHandlers.assets)
router.get(routes.styles, publicHandlers.styles)
router.get(routes.home, staticHandler.home)
