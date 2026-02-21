![Banner](https://raw.githubusercontent.com/ktmcp-cli/taxrates/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Taxrates CLI

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with Taxrates.io.

A production-ready command-line interface for [Taxrates.io](https://taxrates.io/) — global tax rates and VAT number validation. Query tax rates by country, address, coordinates, IP, and validate VAT numbers instantly.

## Features

- **Country Tax Rates** — Get standard and reduced tax rates for any country
- **Location-based Lookup** — Find tax rates by address, coordinates, or IP
- **VAT Validation** — Validate VAT numbers and get company details
- **161+ Countries** — Comprehensive global tax rate coverage
- **JSON output** — All commands support `--json` for scripting
- **Real-time Data** — Always up-to-date tax information

## Installation

```bash
npm install -g @ktmcp-cli/taxrates
```

## Quick Start

```bash
# Get an API key at https://taxrates.io/
taxrates config set --api-key YOUR_API_KEY

# Get tax rates for a country
taxrates country US

# Get tax rate by address
taxrates tax address "1600 Pennsylvania Avenue, Washington DC"

# Validate VAT number
taxrates vat GB123456789
```

## Commands

### Config

```bash
taxrates config set --api-key <key>
taxrates config show
```

### Country Tax Rates

```bash
taxrates country US                  # US tax rates
taxrates country GB                  # UK tax rates
taxrates country DE --json           # Germany (JSON)
```

### Tax by Location

```bash
# By address
taxrates tax address "123 Main St, New York, NY"

# By coordinates
taxrates tax coords 40.7128 -74.0060

# By IP address
taxrates tax ip 8.8.8.8
```

### VAT Validation

```bash
taxrates vat GB123456789             # Validate VAT number
taxrates vat DE123456789 --json      # JSON output
```

### Countries & Rates

```bash
taxrates countries                   # List all supported countries
taxrates rates                       # Get all tax rates
taxrates rates --json | jq '.US'     # US rate via jq
```

## JSON Output

All commands support `--json` for structured output:

```bash
taxrates country US --json | jq '.standard_rate'
taxrates vat GB123456789 --json | jq '.valid'
```

## Use Cases

- **E-commerce** — Calculate correct tax for international sales
- **Invoicing** — Validate customer VAT numbers
- **Compliance** — Stay updated on global tax rates
- **Automation** — Integrate tax lookups into your workflows

## Why CLI > MCP?

No server to run. No protocol overhead. Just install and go.

- **Simpler** — Just a binary you call directly
- **Composable** — Pipe to `jq`, `grep`, `awk`
- **Scriptable** — Works in cron jobs, CI/CD, shell scripts

## License

MIT — Part of the [Kill The MCP](https://killthemcp.com) project.


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.
