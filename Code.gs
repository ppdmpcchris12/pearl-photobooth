// Receives photos from the photobooth page and saves them to your Drive folder.
const FOLDER_ID = '1QUINRqKhbQyV4L1pJzlfu0aCTKea-4ZK';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const blob = Utilities.newBlob(Utilities.base64Decode(d.data), 'image/jpeg', d.name);
    DriveApp.getFolderById(FOLDER_ID).createFile(blob);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  }
}
