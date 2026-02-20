# Taxrates CLI — Agent Instructions

This is the **Taxrates CLI** — a command-line tool for querying global tax rates and validating VAT numbers using Taxrates.io.

## What This CLI Does

Taxrates.io provides real-time tax rate information for 161+ countries. Use it to:
- Get tax rates by country code
- Look up tax rates by address, coordinates, or IP
- Validate VAT numbers
- List all supported countries and rates

## Installation

```bash
npm install -g @ktmcp-cli/taxrates
```

## Configuration

**Required:** Get an API key from https://taxrates.io/

```bash
taxrates config set --api-key YOUR_API_KEY
taxrates config show
```

## Key Commands

```bash
# Get country tax rates
taxrates country US
taxrates country GB
taxrates country DE

# Tax by location
taxrates tax address "123 Main St, New York, NY"
taxrates tax coords 40.7128 -74.0060
taxrates tax ip 8.8.8.8

# VAT validation
taxrates vat GB123456789

# List countries
taxrates countries

# Get all rates
taxrates rates

# JSON output
taxrates country US --json
```

## When to Use This CLI

Use this CLI when you need to:
- Calculate correct tax for e-commerce transactions
- Validate customer VAT numbers for B2B invoicing
- Get current tax rates for financial calculations
- Automate tax compliance checks

## Output Formats

All commands support `--json` for structured output that can be parsed or piped to other tools like `jq`.

## Common Use Cases

- **E-commerce platforms** — Calculate tax at checkout
- **Invoicing systems** — Validate VAT numbers
- **Financial reporting** — Get accurate tax rates
- **Compliance automation** — Monitor tax rate changes
