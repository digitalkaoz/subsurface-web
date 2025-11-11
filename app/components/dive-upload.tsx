import { routes } from "../../routes";

export default function DiveUpload({}) {
  return (
    <form
      method="POST"
      action={routes.dive.upload.action.href()}
      encType="multipart/form-data"
    >
        <input type ="text" name="title" placeholder="Dive Title" required />
      <input type="file" name="diveFile" required />
      <button type="submit">Upload Dive Data</button>
    </form>
  );
}
