# MiniOS

MiniOS is the browser-based desktop inside the monitor in **Between Deadlines**, my interactive 3D portfolio. It is built with React and Vite and also runs as a standalone site.

[Open MiniOS](https://michaelreybelga-os.pages.dev/) · [Enter Between Deadlines](https://michaelreybelga.pages.dev/) · [Room source](https://github.com/KhelProgramming/WebPortfolio)

## Apps

| App | What you’ll find |
| --- | --- |
| **Projects** | Arcade-style case studies with screenshots, demos, and source links. |
| **About** | A field notebook about how I got into computer science and the kinds of projects I build. |
| **Contact** | Links to my résumé, email, GitHub, and LinkedIn. |
| **Blender Journey** | A look at how I modeled the keyboard and built the room. |
| **Credits** | The references, assets, and sound credits behind the project. |

Launch an app from the desktop, taskbar, or Start menu. MiniOS supports window controls, a desktop context menu, and optional click sounds.

## Run locally

Use Node.js **22.12 or newer** and npm.

```sh
git clone https://github.com/KhelProgramming/MiniOs.git
cd MiniOs/mini-os-sandbox
npm ci
npm run dev -- --port 5173 --strictPort
```

Open <http://localhost:5173/>. Run `npm run lint` to check the source, `npm run build` to create `dist/`, or `npm run preview` to serve the build locally.

## Use with Between Deadlines

MiniOS is embedded in the room’s monitor as an iframe. The two apps have separate builds. MiniOS sends a readiness signal to the room after loading its desktop, a second signal after preloading media, and a shutdown signal when the monitor should turn off.

Start MiniOS on port `5173`, then follow the [room’s local setup](https://github.com/KhelProgramming/WebPortfolio#run-locally). If MiniOS is served at another URL, set `VITE_MINIOS_URL` in the room project to point to it.

## Project structure

The React app lives in [`mini-os-sandbox/`](mini-os-sandbox/). The main features are under [`src/features/`](mini-os-sandbox/src/features/), and static files such as the résumé and Blender captures are under [`public/`](mini-os-sandbox/public/).

For Cloudflare Pages, set the root directory to `mini-os-sandbox`, the build command to `npm run build`, and the output directory to `dist`. The deployed MiniOS URL is what the room uses for `VITE_MINIOS_URL`.

## Credits

Built by Michael Rey Belga. The **Credits** app has the full references, including the interactive portfolio work that inspired the desktop and the wallpaper credit.
