# Dayfold

Browse the editions on your [Dayfold](https://github.com/JonathanLemes/dayfold) server and download
them to your reader.

## Set up

1. Enable **Settings > System > Plugins** on the reader.
2. Install this plugin from Plugin Hub, or copy this folder's files to `/plugins/dayfold/` on the SD card.
3. Open **Home > File Transfer > Join a Network**, open the reader's address in a browser, and fill in the
   **Dayfold** card on the Settings page: your server address (for example `https://dayfold.example.com`),
   the feed token from Dayfold's Distribution settings, and the download folder (`/News` by default).
4. On the reader, open **Home > Plugins > Dayfold**, pick an edition and download it. Editions are listed by
   title, so the newest is at the bottom.

On CrossSmudge, leave **Show Today's Paper on the Home menu** ticked when you save. Saving then writes
`/.crosssmudge/daily-paper.json`, and **Today's Paper** on Home opens the newest edition in that folder,
or this catalog when today's edition is missing, and deletes old editions.

If your server sits behind a sign-in page (for example a single sign-on proxy), give the plugin an address
that reaches Dayfold directly. Dayfold checks the feed token itself.

## Privacy

The server address and token are saved in this plugin's folder on the SD card (`config.json` and
`token.json`), and the token travels in the feed links. Anyone with the SD card can read it. Uninstalling
the plugin deletes those files; downloaded editions stay in their folder.
