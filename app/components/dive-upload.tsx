import { routes } from '../../routes'

export default function DiveUpload() {
  return (
    <div class="dive-upload-form card">
        <form
            method="POST"
            action={routes.dive.upload.action.href()}
            encType="multipart/form-data"
        >
            <input type="text" name="title" placeholder="Dive Title" required/>
            <input
                aria-describedby="upload dive log file" name="diveFile" type="file" accept=".fit"/>
            <button type="submit">Upload Dive Data</button>
        </form>
    </div>
  )
}
