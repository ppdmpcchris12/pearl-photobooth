# Pearl Christmas Photobooth

Browser photobooth for phones, tablets and laptops. 4 frames, one print size (4 x 6 in / 102 x 152 mm, smaller than half of A4).

## 1. Connect it to your Google Drive folder (one time)
1. Go to script.google.com, click **New project**, paste in `apps-script/Code.gs`.
2. Click **Deploy > New deployment > Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy and approve the permissions.
3. Copy the **Web app URL** and paste it into `DRIVE_SCRIPT_URL` near the top of the script in `index.html`.
4. Make sure the Google account you deployed with can edit the Drive folder.

## 2. Put it online with GitHub Desktop
1. GitHub Desktop > **File > New repository**, name it `pearl-photobooth`, and choose this folder as the location (or add these files to the repo folder).
2. Commit, then **Publish repository** (public is needed for free GitHub Pages).
3. On github.com open the repo > **Settings > Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After a minute your link is `https://YOUR-USERNAME.github.io/pearl-photobooth/`. Open it on any phone or laptop, or turn it into a QR code for guests.

## Printing
Tap **Print** and choose a 4 x 6 in (4R) paper size with margins set to none. Use the Save button on phones that cannot print directly.

## Edit
Event title, countdown and Drive URL are in `CONFIG` at the top of the script in `index.html`. Frames are listed in `DESIGNS`.
