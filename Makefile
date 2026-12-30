# =============================================================================
# Envilder SDK — Makefile
# =============================================================================
# Targets follow the pattern: <action>-sdk-<stack>
#   check  → format/lint/type verification (no changes)
#   format → auto-fix formatting
#   build  → compile (stacks that need it)
#   test   → run all tests
# =============================================================================

.DEFAULT_GOAL := help

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
DOTNET_SRC  := src/sdks/dotnet
DOTNET_TEST := tests/sdks/dotnet

PYTHON_SRC  := src/sdks/python
PYTHON_TEST := tests/sdks/python

NODEJS_SRC  := src/sdks/nodejs
NODEJS_TEST := tests/sdks/nodejs

# ---------------------------------------------------------------------------
# .NET SDK
# ---------------------------------------------------------------------------
.PHONY: check-sdk-dotnet format-sdk-dotnet build-sdk-dotnet test-sdk-dotnet

check-sdk-dotnet: ## Verify .NET formatting (no changes)
	dotnet format $(DOTNET_SRC)/Envilder.sln --verify-no-changes --verbosity normal

format-sdk-dotnet: ## Auto-format .NET code
	dotnet format $(DOTNET_SRC)/Envilder.sln

build-sdk-dotnet: ## Build .NET SDK
	dotnet build $(DOTNET_SRC)/Envilder.sln -c Release

test-sdk-dotnet: build-sdk-dotnet ## Run all .NET tests
	dotnet test $(DOTNET_SRC)/Envilder.sln --no-build -c Release \
		--logger:"console;verbosity=detailed"

# ---------------------------------------------------------------------------
# Python SDK
# ---------------------------------------------------------------------------
.PHONY: install-sdk-python check-sdk-python format-sdk-python test-sdk-python

install-sdk-python: ## Install Python SDK in project-local venv
	cd $(PYTHON_SRC) && uv sync --all-extras

check-sdk-python: ## Verify Python formatting + types (no changes)
	uv run --project $(PYTHON_SRC) black --check $(PYTHON_SRC)/envilder/
	uv run --project $(PYTHON_SRC) isort --check-only $(PYTHON_SRC)/envilder/
	uv run --project $(PYTHON_SRC) mypy $(PYTHON_SRC)/envilder/
	uv run --project $(PYTHON_SRC) black --check $(PYTHON_TEST)/
	uv run --project $(PYTHON_SRC) isort --check-only $(PYTHON_TEST)/

format-sdk-python: ## Auto-format Python code (black + isort)
	uv run --project $(PYTHON_SRC) black $(PYTHON_SRC)/envilder/
	uv run --project $(PYTHON_SRC) black $(PYTHON_TEST)/
	uv run --project $(PYTHON_SRC) isort $(PYTHON_SRC)/envilder/
	uv run --project $(PYTHON_SRC) isort $(PYTHON_TEST)/

test-sdk-python: ## Run all Python tests
	uv run --project $(PYTHON_SRC) pytest $(PYTHON_TEST)/ -v --junitxml=$(PYTHON_TEST)/test-results.xml

# ---------------------------------------------------------------------------
# Node.js SDK
# ---------------------------------------------------------------------------
.PHONY: check-sdk-nodejs format-sdk-nodejs build-sdk-nodejs test-sdk-nodejs

check-sdk-nodejs: ## Verify Node.js SDK formatting (no changes)
	pnpm -w exec biome check $(NODEJS_SRC)/src/ $(NODEJS_TEST)/

format-sdk-nodejs: ## Auto-format Node.js SDK code
	pnpm -w exec biome check --write --unsafe $(NODEJS_SRC)/src/ $(NODEJS_TEST)/ && pnpm -w exec biome format --write $(NODEJS_SRC)/src/ $(NODEJS_TEST)/

build-sdk-nodejs: ## Build Node.js SDK
	cd $(NODEJS_SRC) && pnpm build

test-sdk-nodejs: build-sdk-nodejs ## Run Node.js SDK unit tests
	cd $(NODEJS_TEST) && pnpm vitest run --reporter=verbose --exclude="**/acceptance/**"

# ---------------------------------------------------------------------------
# All SDKs
# ---------------------------------------------------------------------------
.PHONY: check-sdk format-sdk build-sdk test-sdk

check-sdk: check-sdk-dotnet check-sdk-python check-sdk-nodejs ## Verify all SDKs
format-sdk: format-sdk-dotnet format-sdk-python format-sdk-nodejs ## Format all SDKs
build-sdk: build-sdk-dotnet build-sdk-nodejs ## Build all SDKs
test-sdk: test-sdk-dotnet test-sdk-python test-sdk-nodejs ## Test all SDKs

# ---------------------------------------------------------------------------
# Help
# ---------------------------------------------------------------------------
define HELP_TEXT
Available targets:
  .NET SDK
    check-sdk-dotnet            Verify .NET formatting
    format-sdk-dotnet           Auto-format .NET code
    build-sdk-dotnet            Build .NET SDK
    test-sdk-dotnet             Run .NET unit tests
  Python SDK
    install-sdk-python          Install Python SDK (editable + dev)
    check-sdk-python            Verify Python formatting + types
    format-sdk-python           Auto-format Python code
    test-sdk-python             Run all Python tests
  Node.js SDK
    check-sdk-nodejs            Verify Node.js SDK formatting
    format-sdk-nodejs           Auto-format Node.js SDK code
    build-sdk-nodejs            Build Node.js SDK
    test-sdk-nodejs             Run Node.js SDK unit tests
  All SDKs
    check-sdk                   Verify all SDKs
    format-sdk                  Format all SDKs
    build-sdk                   Build all SDKs
    test-sdk                    Test all SDKs
endef

.PHONY: help
help: ## Show this help
	$(info $(HELP_TEXT))
	@cd .
