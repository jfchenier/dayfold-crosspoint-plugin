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

On CrossSmudge, **Today's Paper** on Home then opens the newest edition in that folder and deletes old ones.

## Privacy

The server address and token are saved in this plugin's folder on the SD card (`config.json` and
`token.json`), and the token travels in the feed links. Anyone with the SD card can read it. Uninstalling
the plugin deletes those files; downloaded editions stay in their folder.
