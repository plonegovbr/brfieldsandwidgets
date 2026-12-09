### Defensive settings for make:
#     https://tech.davis-hansson.com/p/make/
SHELL:=bash
.ONESHELL:
.SHELLFLAGS:=-eu -o pipefail -c
.SILENT:
.DELETE_ON_ERROR:
MAKEFLAGS+=--warn-undefined-variables
MAKEFLAGS+=--no-builtin-rules

CURRENT_DIR:=$(shell dirname $(realpath $(lastword $(MAKEFILE_LIST))))

# We like colors
# From: https://coderwall.com/p/izxssa/colored-makefile-for-golang-projects
RED=`tput setaf 1`
GREEN=`tput setaf 2`
RESET=`tput sgr0`
YELLOW=`tput setaf 3`

# Settings of the repository, from repository.toml
REPOPLONE ?= uvx --prerelease=allow repoplone
REPOSITORY_SETTINGS := $(shell $(REPOPLONE) settings dump)
# $(call setting,<jq filter>): one value of the settings
setting = $(shell echo '$(REPOSITORY_SETTINGS)' | jq -r '$(1)')
# This folder is the `aurora` component
COMPONENT := .components[] | select(.name == "aurora")

# The Aurora add-on of the component
ADDON_NAME := $(call setting,.packages[] | select(.type == "node-aurora" and (.components | index("aurora"))) | .name)
IMAGE_TAG=latest
IMAGE_NAME=$(call setting,$(COMPONENT) | .image_name):$(IMAGE_TAG)

# Environment variables to be exported
export AURORA_VERSION := $(call setting,$(COMPONENT) | .base_package_version)
export PLONE_VERSION := $(call setting,.components[] | select(.name == "backend") | .base_package_version)

DOCKER_IMAGE=plone/server-dev:${PLONE_VERSION}

# The Plone site of the Aurora app, in the backend of `../backend`
PLONE_API_PATH ?= http://localhost:8080/aurora

.PHONY: help
help: ## Show this help
	@echo -e "$$(grep -hE '^\S+:.*##' $(MAKEFILE_LIST) | sed -e 's/:.*##\s*/:/' -e 's/^\(.\+\):\(.*\)/\\x1b[36m\1\\x1b[m:\2/' | column -c2 -t -s :)"

.PHONY: debug-settings
debug-settings:  ## Debug settings
	@echo "AURORA_VERSION: $(AURORA_VERSION)"
	@echo "PLONE_VERSION: $(PLONE_VERSION)"
	@echo "ADDON_NAME: $(ADDON_NAME)"
	@echo "IMAGE_NAME: $(IMAGE_NAME)"

# Dev Helpers
.PHONY: clean
clean: ## Clean environment
	@echo "$(RED)==> Cleaning node_modules and the build$(RESET)"
	rm -rf node_modules build .react-router .plone

.PHONY: install
install: ## Installs the add-on in a development environment
	@echo "$(GREEN)Install$(RESET)"
	pnpm install
	$(MAKE) build-deps

# Plone Aurora loads @plonegovbr/brwidgets from its build, with the
# translations the build copies next to it. A fresh checkout has no build.
../packages/brwidgets/dist: $(shell find ../packages/brwidgets/src ../packages/brwidgets/locales -type f)
	pnpm --filter @plonegovbr/brwidgets build

.PHONY: build-deps
build-deps: ../packages/brwidgets/dist ## Build dependencies

# Plone Aurora core overlay

CORE_REPOSITORY ?= https://github.com/plone/aurora.git
CORE_BRANCH ?= main

.PHONY: core
core: ## Check out Plone Aurora in core/, and develop against it instead of the released packages
	@echo "$(GREEN)Check out Plone Aurora $(CORE_BRANCH) in core/$(RESET)"
	test -d core || git clone --filter=blob:none --branch $(CORE_BRANCH) $(CORE_REPOSITORY) core
	pnpm install
	$(MAKE) build-core

.PHONY: build-core
build-core: ## Build the packages of the Plone Aurora checkout in core/
	@test -d core || (echo "$(RED)No core/ checkout. Run make core first.$(RESET)" && exit 1)
	pnpm --filter './core/packages/*' --if-present run build
	pnpm --filter @plone/controlpanels build:css

.PHONY: remove-core
remove-core: ## Remove the core/ checkout, and use the released packages again
	rm -rf core
	pnpm install

.PHONY: start
start: build-deps ## Starts Plone Aurora on port 3100 against the aurora site, reloading the add-on on changes
	PLONE_API_PATH=$(PLONE_API_PATH) pnpm start

.PHONY: build
build: build-deps ## Build a production bundle for distribution of the project with the add-on
	pnpm build

.PHONY: typecheck
typecheck: ## Check the types of the app and the add-on
	pnpm typecheck

# Plone Aurora has no message extraction. The messages of the widgets are in
# the catalogs of @plonegovbr/brwidgets, `locales/<language>/common.json`:
# check they are in sync.
.PHONY: i18n
i18n: ## Check the translations of the widgets
	pnpm i18n

.PHONY: ci-i18n
ci-i18n: ## Check the translations of the widgets in CI
	pnpm i18n

.PHONY: format
format: ## Format codebase
	pnpm prettier:fix
	pnpm lint:fix
	pnpm stylelint:fix

.PHONY: lint
lint: ## Lint, or catch and remove problems, in code base
	pnpm lint
	pnpm prettier
	pnpm stylelint --allow-empty-input
	pnpm typecheck

.PHONY: test
test: ## Run unit tests
	pnpm test

.PHONY: ci-test
ci-test: ## Run unit tests in CI
	CI=1 pnpm test --run

.PHONY: backend-docker-start
backend-docker-start:	## Starts a Docker-based backend for development
	@echo "$(GREEN)==> Start Docker-based Plone Backend$(RESET)"
	docker run -it --rm --name=backend -p 8080:8080 -e SITE=aurora $(DOCKER_IMAGE)

## Storybook
# The stories of the Aurora add-on. The repository's `make storybook-start`
# and `make storybook-build` add the Volto app's Storybook to it as a
# reference. The stories use the source of @plonegovbr/brwidgets, so no
# `build-deps`.
STORYBOOK_BUILD_DIR ?= $(CURRENT_DIR)/.storybook-build
# Options of `storybook dev`, such as `--ci --no-open`
STORYBOOK_ARGS ?=

.PHONY: storybook-start
storybook-start: ## Start Storybook server on port 6106
	@echo "$(GREEN)==> Start Storybook$(RESET)"
	pnpm run storybook $(STORYBOOK_ARGS)

.PHONY: storybook-build
storybook-build: ## Build Storybook
	@echo "$(GREEN)==> Build Storybook$(RESET)"
	pnpm run storybook-build -o $(STORYBOOK_BUILD_DIR)

.PHONY: storybook-test
storybook-test: ## Test every story of the built Storybook: render, play function, accessibility
	@echo "$(GREEN)==> Test the stories$(RESET)"
	pnpm exec playwright install chromium
	pnpm run storybook-test $(STORYBOOK_BUILD_DIR)

.PHONY: build-image
build-image:  ## Build Docker Image
	@DOCKER_BUILDKIT=1 docker build .. -t $(IMAGE_NAME) -f Dockerfile --build-arg AURORA_VERSION=$(AURORA_VERSION)
