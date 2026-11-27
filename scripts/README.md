# Encode site media

Install FFmpeg with libx264, libvpx-vp9, and libopus support. Run from the repository root.

```bash
scripts/encode-media.sh ~/Videos/hydro.mov hero-hydroseed --mute
scripts/encode-media.sh ~/Videos/drill.mov drill-pass --captions
```

Slots are `hero-hydroseed`, `drill-pass`, `broadcast`, `crimper`, `hydromulch`, `pedro-established`, and `what-we-do`.

The script writes an MP4, a WebM, and a JPEG poster to `public/media/`. It replaces these three files when rerun for a slot. For clips shorter than a second the poster uses the first frame. Use `--mute` for the hero and any other slot that should have no audio. Use `--captions` to create a WebVTT stub. Replace its example cue before publishing. An existing VTT is preserved.
