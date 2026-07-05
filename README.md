# Kestrel — Design Studio

A lightweight, login-free design tool inspired by Figma: draw shapes, nest layers into frames, resize with handles, and export your canvas as real code.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Features

- **No login** — everything lives in memory for the session.
- **Pages**: Home, Dashboard (your projects), Profile, Editor.
- **Canvas tools**: rectangle, ellipse, text, select.
- **Resize**: 8-point drag handles on any selected element or frame.
- **Nesting**: drag a layer onto another layer in the Layers panel to make it a child; use "Wrap in frame" to turn a shape into a parent container.
- **Inspector**: position, size, fill, corner radius, text content.
- **Code export**: pick HTML/CSS, React, SwiftUI, or Flutter and get generated code for your current canvas, with a one-click copy button.
- **Light / dark mode**: toggle in the sidebar; the choice is remembered between sessions.

## Notes

This is a from-scratch design tool inspired by Figma's core interactions — it is not affiliated with or a byte-for-byte copy of Figma (that isn't something a single project can reproduce, given Figma represents years of engineering work).
