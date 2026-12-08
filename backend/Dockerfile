# syntax=docker/dockerfile:1
ARG PLONE_VERSION=6.2.2
FROM plone/server-builder:${PLONE_VERSION} AS builder

WORKDIR /app


# Built from the repository root: `docker build . -f backend/<Dockerfile>`.
# The demo project goes to `src`, and the add-on to
# `packages/plonegovbr-brfields`, where `../packages` in `mx.ini` finds it.
COPY backend/scripts/ scripts/
COPY backend src
COPY packages/plonegovbr-brfields packages/plonegovbr-brfields

# Install local requirements and pre-compile mo files
RUN <<EOT
    set -e
    bin/pip install mxdev uv
    sed -i 's/-e .\[test\]/./g' src/mx.ini
    cd /app/src
    # remove potentially existing virtualenv from local build
    rm -rf .venv
    ../bin/mxdev -c mx.ini
    ../bin/uv pip install -r requirements-mxdev.txt
    ../bin/python /compile_mo.py
EOT

FROM plone/server-prod-config:${PLONE_VERSION}

LABEL maintainer="PloneGov-BR <gov@plone.org.br>" \
      org.label-schema.name="brfieldsandwidgets-backend" \
      org.label-schema.description="Brazilian Fields and Widgets for Plone backend image." \
      org.label-schema.vendor="PloneGov-BR"

# Copy /app from builder
COPY --from=builder /app /app

RUN <<EOT
    set -e
    ln -s /data /app/var
EOT
