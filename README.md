# 🟢 Tinsel Tilt

Tilt an icy toy board to roll the perfect snowball. Gather powder, melt off a layer and raise six Christmas snowmen.

[Open 🟢 Tinsel Tilt](https://winterlabs.srv1165436.hstgr.cloud/tinsel-tilt/) · [Watch the 27-second film](https://winterlabs.srv1165436.hstgr.cloud/tinsel-tilt/watch.html) · [Read the project notes](projects/tinsel-tilt/README.md)

[![🟢 Tinsel Tilt film poster](projects/tinsel-tilt/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/tinsel-tilt/watch.html)

Built for [AI Agent Battle #1: Christmas Jam](https://itch.io/jam/ai-agent-battle-christmas-jam). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/tinsel-tilt/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/tinsel-tilt/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py tinsel-tilt
```

To test the hosted app and film playback, run `python test/flows.py tinsel-tilt --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/tinsel-tilt/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/6228d6500c1322fc4f038a269b701190396a81d3/projects/tinsel-tilt/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/6228d6500c1322fc4f038a269b701190396a81d3/motion/tinsel-tilt) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/tinsel-tilt.mp4). The film’s SHA-256 digest is `6c94b29092add1355a195e1444c35bc82d5390a67759d6b25cd1ee30a034f53e`.
