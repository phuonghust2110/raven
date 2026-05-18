---
name: ioc-processing
description: Enforce IOC ingestion pipeline rules, normalization logic, deduplication strategy, and data preservation requirements. Use when writing or reviewing fetchers, parsers, normalizers, deduplicators, enrichment workers, Kafka consumers/producers, or any code that handles IOC data (ip, domain, url, hash, email).
---

# IOC Processing Rules

Apply these rules to all code that touches IOC data.

## IOC Types

Supported types: `ip`, `domain`, `url`, `hash`, `email`.

## Data Preservation

Always preserve:

* `original_value`
* `normalized_value`
* source metadata

## Normalization Rules

IOC normalization must:

* lowercase domains
* remove protocols
* deobfuscate `hxxp` and `[.]`
* strip ports and paths where appropriate

Never collapse subdomains into root domains automatically.

## Ingestion Pipeline

```
fetcher -> kafka -> parser -> normalizer -> deduplicator -> enrichment -> persistence
```

* Feed fetchers must never contain normalization logic.
* Enrichment workers must be asynchronous.
* Invalid IOC values must go to dead-letter queue.

## Deduplication

Duplicate IOC detection uses:

* `type`
* `normalized_value`

## Scoring

IOC source confidence affects scoring.
