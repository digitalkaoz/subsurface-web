import type { RouteHandlers } from '@remix-run/fetch-router'
import { redirect } from '@remix-run/fetch-router/response-helpers'
import { routes } from '../routes'
import DiveUpload from './components/dive-upload.tsx'
import { addDive, parseDiveData } from './storage/dives.ts'
import { render } from './utils/render'
import { uploadsStorage } from './utils/uploads.ts'
import DiveList from "./components/dive-list.tsx";

export default {
  use: [],
  handlers: {
    index() {
        return render(<DiveList />)
    },
    upload: {
      index() {
        return render(<DiveUpload />)
      },
      async action({ formData, params }) {
        const fileName = formData.get('diveFile')
        if (!fileName) {
          console.error('No diveFile in formData')
          return redirect(routes.home.href())
        }
        const file = await uploadsStorage.get(fileName as string)
        if (!file) {
          console.error('File not found')
          return redirect(routes.home.href())
        }
        try {
          const diveData = await parseDiveData(file)
          addDive({
            title: formData.get('title') as string,
            duration: Number(diveData.sessions[0].total_elapsed_time),
            data: JSON.stringify(diveData),
          })
          await uploadsStorage.remove(fileName as string)
        }
        catch (error) {
          console.error('Error parsing dive data:', error)
          return redirect(routes.home.href())
        }

        return redirect(routes.home.href())
      },
    },
  },
} satisfies RouteHandlers<typeof routes.dive>
