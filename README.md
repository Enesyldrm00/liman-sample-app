# liman-sample-app

A tiny Node HTTP server for trying out [Liman](https://github.com/Enesyldrm00/Liman-Mini-Pass).

- `/` returns the release and `APP_VERSION` from the environment
- `/healthz` is the health path
- `/work?ms=` burns CPU for up to 5 s
- listens on `0.0.0.0:$PORT` and shuts down cleanly on `SIGTERM`
