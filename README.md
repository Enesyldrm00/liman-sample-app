# liman-sample-app

A tiny Node HTTP server for trying out [Liman](https://github.com/Enesyldrm00/Liman-Mini-Pass).

- `/` returns the release and `APP_VERSION` from the environment
- `/healthz` is the health path
- `/work?ms=` burns CPU for up to 5 s
- listens on `0.0.0.0:$PORT` and shuts down cleanly on `SIGTERM`

## Scenario tags

Liman's end-to-end script (`pnpm e2e` in the Liman repo) deploys these commits. Each tag
points to a commit off `main`; `/` reports the tag name as `release`.

| Tag          | What happens in Liman                                    |
| ------------ | -------------------------------------------------------- |
| `good`       | Builds and goes live                                     |
| `good-next`  | Same as `good` with another release, to measure updates  |
| `bad-health` | Builds, but `/healthz` answers 500: the old version stays |
| `bad-build`  | The Dockerfile fails: build `failed (building)`          |
| `crash`      | Exits right after start: the old version stays           |
