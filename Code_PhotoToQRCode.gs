// 紀文藝社 AR 試衣館 · Google Drive 相片儲存與 QR Code 分享腳本 (@phototoqrcode)
// 部署方式：於 script.google.com 貼上 -> 部署 -> 新增部署作業 -> 網頁應用程式 -> 執行身分：我 -> 誰可以存取：所有人
const TARGET_FOLDER_ID = '1CoWqXkOrNM_HWaRB4cJqhHnZWydgxUA6';

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const base64Data = (payload.imageBase64 || payload.base64 || '').replace(/^data:image\/\w+;base64,/, '');
    const fileName = payload.fileName || payload.filename || ('紀文藝社_AR相片_' + Date.now() + '.jpg');
    const mimeType = payload.mimeType || 'image/jpeg';

    const blob = Utilities.newBlob(Utilities.base64Decode(base64Data), mimeType, fileName);
    const folder = DriveApp.getFolderById(TARGET_FOLDER_ID);
    const file = folder.createFile(blob);

    // 讓遊人掃描 QR Code 即可免登入瀏覽與下載相片
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    const fileId = file.getId();
    const downloadUrl = 'https://drive.google.com/uc?export=download&id=' + fileId;
    const viewUrl = 'https://drive.google.com/file/d/' + fileId + '/view?usp=sharing';

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', ok: true, fileId: fileId, downloadUrl: downloadUrl, viewUrl: viewUrl }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', ok: false, message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', folderId: TARGET_FOLDER_ID }))
    .setMimeType(ContentService.MimeType.JSON);
}
