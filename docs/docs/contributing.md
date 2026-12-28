---
myst:
  html_meta:
    "description": "Set up the Brazilian Fields and Widgets for Plone repository, run its tests and Storybook, and build this documentation."
    "property=og:description": "Set up the Brazilian Fields and Widgets for Plone repository, run its tests and Storybook, and build this documentation."
    "property=og:title": "Contributing"
    "keywords": "Plone, plonegovbr.brfields, volto-brwidgets, contributing, development, tests, Storybook"
---

(contributing)=

# Contributing

The repository is a monorepo holding the packages and this documentation.

| Path | Holds |
|---|---|
| `packages/plonegovbr-brfields/` | `plonegovbr.brfields` |
| `packages/volto-brwidgets/` | `@plonegovbr/volto-brwidgets` |
| `packages/aurora-brwidgets/` | `@plonegovbr/aurora-brwidgets` |
| `packages/brwidgets/` | `@plonegovbr/brwidgets`: formatting, validators and translated messages, shared by the widgets |
| `backend/` | `demo`, the Plone project to develop and try `plonegovbr.brfields` |
| `volto/` | The Volto project to develop and try `@plonegovbr/volto-brwidgets` |
| `volto/packages/demo/` | `demo`, the Volto add-on of that project: it installs `@plonegovbr/volto-brwidgets`, and configures the site `volto` |
| `aurora/` | The Plone Aurora app to develop and try `@plonegovbr/aurora-brwidgets` |
| `aurora/packages/demo/` | `demo`, the Plone Aurora add-on of that app: it installs `@plonegovbr/aurora-brwidgets`, and configures the site `aurora` |
| `docs/` | This documentation |

Report problems and propose changes on [GitHub](https://github.com/plonegovbr/brfieldsandwidgets).

## Set up

You need [uv](https://docs.astral.sh/uv/), Node.js 24, and [pnpm](https://pnpm.io/).

Install the backend and both frontends from the repository root.

```shell
make install
```

The backend's installation also creates the Plone sites `volto` and `aurora`, each with the example content of the demo project for its frontend.
The virtual environment is in `.venv`, at the repository root.

## Run

Start the backend at `http://localhost:8080`.

```shell
make backend-start
```

In a second terminal, start the Volto frontend at `http://localhost:3000`.

```shell
make volto-start
```

Or start the Plone Aurora frontend at `http://localhost:3100`.

```shell
make aurora-start
```

Log in with the username `admin` and the password `admin`.

## Test

Run every test suite from the repository root.

```shell
make test
```

Or run one of them.

```shell
make backend-test
make volto-test
make aurora-test
```

To see the test coverage of `plonegovbr.brfields`, run the following commands.

```shell
cd backend
make test-coverage
```

## Format and lint

```shell
make format
make lint
```

`make lint` also checks the types of the frontend add-ons, as continuous integration does.

## Storybook

Every component of both frontend add-ons has stories next to its source, in `*.stories.tsx` files.
The Plone Aurora app's Storybook shows the stories of the Plone Aurora add-on, and the Volto app's Storybook as a reference.
Start both, and open the Plone Aurora app's at `http://localhost:6106`.

```shell
make storybook-start
```

To build both, composed, in `.storybook-build`, run `make storybook-build`.
Then test every story of both, as continuous integration does.

```shell
make storybook-test
```

The test checks that each story renders, that its play function passes, and that axe finds no accessibility violation in it.
A story that needs an axe rule turned off sets it in its `a11y` parameter, with a comment that says why.

## Documentation

This documentation is written in {term}`MyST`, and structured following {term}`Diátaxis`.
Preview it while you edit.

```shell
make docs-live
```

Before proposing a change, build it and run the checks continuous integration runs.

```shell
cd docs
make html
make linkcheckbroken
make vale
```

## Changelog

Every change carries a news fragment, in the folder of the part it changes.

| Part | Folder |
|---|---|
| The repository | `news/` |
| `plonegovbr.brfields` | `packages/plonegovbr-brfields/news/` |
| `@plonegovbr/volto-brwidgets` | `packages/volto-brwidgets/news/` |
| `@plonegovbr/aurora-brwidgets` | `packages/aurora-brwidgets/news/` |
| `@plonegovbr/brwidgets` | `packages/brwidgets/news/` |

Name a fragment after its issue, as `42.bugfix`, or with a short slug, as `+new-field.feature`.
Its type is one of `breaking`, `feature`, `bugfix`, `internal`, `documentation`, or `tests`.

## Releases

The four packages are released together, with one version.
`repoplone release` bumps the versions, builds the changelogs, tags the release, and creates it on GitHub.
It uploads nothing itself: publishing the GitHub release starts the `Release` workflow, `.github/workflows/release.yml`.

That workflow publishes `plonegovbr.brfields` to PyPI, and the three Node packages to npm, `@plonegovbr/brwidgets` first, since both add-ons depend on it.
A pre-release goes to the npm dist-tag named after it, as `beta` for `1.0.0-beta.2`, and a final release to `latest`.

Both registries use trusted publishing, so the repository stores no token.
Each package needs a trusted publisher on its registry with these values:

| Setting | Value |
|---|---|
| Repository | `plonegovbr/brfieldsandwidgets` |
| Workflow | `release.yml` |
| Environment | `release` |

npm checks the publisher against `release.yml`, which publishes the packages that `release-build-node.yml` builds.

The workflow builds all the packages first, then publishes them from one job.
A maintainer approves the release once, in the `release` environment, after every package is built.

If publishing fails, run the `Release` workflow by hand from `main`, with the release's tag.
It skips the versions already on a registry.
