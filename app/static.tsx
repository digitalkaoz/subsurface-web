import type { BuildRouteHandler } from '@remix-run/fetch-router'

import { Frame } from '@remix-run/dom'

import { routes } from '../routes.ts'
import { Layout } from './layout.tsx'

import { getDives } from './storage/dives.ts'
// import { loadAuth } from './middleware/auth.ts'
// import { searchBooks } from './models/books.ts'
import { render } from './utils/render.ts'
import DiveList from "./components/dive-list.tsx";
import {dom} from "@remix-run/events";

export const home: BuildRouteHandler<'GET', typeof routes.home> = {
  use: [
    /* loadAuth */
  ],
  async handler() {
    return render(
      <Layout>
          <Frame fallback={<div>Loading...</div>} src={routes.dive.upload.index.href()} />
          <button on={dom.click(() => {
              alert(1);
          })} >Click</button>
          <DiveList />
          {/*<Frame fallback={<div>Loading...</div>} src={routes.dive.index.href()} />*/}

        {/*
            <a href={routes.books.index.href()} class="btn">
          */}
      </Layout>,
    )
  },
}
