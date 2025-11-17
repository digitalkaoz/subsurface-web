import { routes } from '../../routes.ts'

import DiveUpload from '../components/dive-upload.tsx'
import DiveList from "../components/dive-list.tsx";
/*
import { getBookBySlug } from '../models/books.ts'
import { BookCard } from '../components/book-card.tsx'
import { getStorage } from './context.ts'
import { getCart } from '../models/cart.ts'
import { SESSION_ID_KEY } from '../middleware/auth.ts'
*/

export async function resolveFrame(frameSrc: string) {
  const url = new URL(frameSrc, 'http://localhost:44100')

  console.log('Resolving frame for URL:', url.href)

  const isdiveUpload = routes.dive.upload.index.match(url)
  if (isdiveUpload) {
    return <DiveUpload />
  }

    const isdiveList = routes.dive.index.match(url)
    if (isdiveList) {
        return <DiveList />
    }

  /*  let bookCardMatch = routes.fragments.bookCard.match(url)
  if (bookCardMatch) {
    let slug = bookCardMatch.params.slug
    let book = getBookBySlug(slug)

    if (!book) {
      throw new Error(`Book not found: ${slug}`)
    }

    let cart = getCart(getStorage().get(SESSION_ID_KEY))
    let inCart = cart.items.some((item) => item.slug === slug)

    return <BookCard book={book} inCart={inCart} />
  }
*/

  throw new Error(`Failed to fetch ${frameSrc}`)
}
