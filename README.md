# Dayfold plugin for CrossPoint readers

A [CrossPoint plugin](https://github.com/crosspoint-reader/crosspoint-plugin-hub) that lists the editions
on a [Dayfold](https://github.com/JonathanLemes/dayfold) server through its OPDS feed (`/opds`) and
downloads the one you pick to the reader's SD card. Made for
[CrossSmudge](https://github.com/jfchenier/crosssmudge-ssh), where **Today's Paper** opens the newest one.

The plugin itself is in [`dayfold.crosspoint-plugin/`](dayfold.crosspoint-plugin/); see its README for setup.

## Releasing

Bump `version` in `dayfold.crosspoint-plugin/manifest.json`, then publish a GitHub Release tagged
`vMAJOR.MINOR.PATCH` with the same number. Plugin Hub picks it up on its next refresh.
