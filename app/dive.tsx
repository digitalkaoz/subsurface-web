import type { RouteHandlers } from "@remix-run/fetch-router";
import { routes } from "../routes";
import { render } from "./utils/render";
import DiveUpload from "./components/dive-upload.tsx";
import { uploadsStorage } from "./utils/uploads.ts";
import { redirect } from "@remix-run/fetch-router/response-helpers";
import { addDive, parseDiveData, type Dive } from "./storage/dives.ts";

export default {
  use: [],
  handlers: {
    upload: {
      index() {
        return render(<DiveUpload />);
      },
      async action({ formData, params }) {
        const fileName = formData.get("diveFile");
        if (!fileName) {
          console.error("No diveFile in formData");
          return redirect(routes.home.href());
        }
        let file = await uploadsStorage.get(fileName as string);
        if (!file) {
          console.error("File not found");
          return redirect(routes.home.href());
        }
        try {
          const diveData = await parseDiveData(file);
          addDive({
            title: formData.get("title") as string,
            duration: Number(diveData.sessions[0].total_elapsed_time),
            data: JSON.stringify(diveData),
          });
          await uploadsStorage.remove(fileName as string);
        } catch (error) {
          console.error("Error parsing dive data:", error);
          return redirect(routes.home.href());
        }

        return redirect(routes.home.href());
      },
    },
  },
} satisfies RouteHandlers<typeof routes.dive>;
