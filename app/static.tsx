import type { BuildRouteHandler, RouteHandlers } from "@remix-run/fetch-router";
import { Frame } from "@remix-run/dom";

import { routes } from "../routes.ts";

import { Layout } from "./layout.tsx";
//import { loadAuth } from './middleware/auth.ts'
//import { searchBooks } from './models/books.ts'
import { render } from "./utils/render.ts";
import FitParser from "fit-file-parser";

import { readFile } from "node:fs/promises";
import { getDives } from "./storage/dives.ts";

export let home: BuildRouteHandler<"GET", typeof routes.home> = {
  use: [
    /*loadAuth*/
  ],
  async handler() {
    const parser = new FitParser.default({
      force: true,
      speedUnit: "km/h",
      lengthUnit: "m",
      temperatureUnit: "celsius",
      elapsedRecordField: true,
      mode: "list",
    });
    const buffer = await readFile(
      import.meta.dirname + "/../public/assets/dive.fit"
    );

    const data = await new Promise((resolve, reject) => {
      parser.parse(buffer, (error: Error, data: unknown) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });

    const dives = getDives();

    return render(
      <Layout>
        <div class="card">
          <div class="card">
            <Frame
              fallback={<div>Loading...</div>}
              src={routes.dive.upload.index.href()}
            />
          </div>

          {dives.map((dive) => (
            <div key={dive.id}>
              <h3>{dive.title}</h3>
              <p>Location: {dive.location}</p>
              <p>Duration: {dive.duration} seconds</p>
              <p>Timestamp: {new Date(dive.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>

        <pre>{JSON.stringify(data, null, 2)}</pre>
        {/*          <h1>Welcome to the Bookstore</h1>
          <p style="margin: 1rem 0;">
            Discover your next favorite book from our curated collection of fiction, non-fiction,
            and more.
          </p>
          <p>
            <a href={routes.books.index.href()} class="btn">
              Browse Books
            </a>
          </p>
        </div>

        <h2 style="margin: 2rem 0 1rem;">Featured Books</h2>
        <div class="grid">
          <Frame src={routes.fragments.bookCard.href({ slug: 'bbq' })} />
          <Frame src={routes.fragments.bookCard.href({ slug: 'heavy-metal' })} />
          <Frame src={routes.fragments.bookCard.href({ slug: 'three-ways' })} />
          */}
      </Layout>
    );
  },
};
