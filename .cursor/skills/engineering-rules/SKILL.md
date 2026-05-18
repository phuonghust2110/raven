---
name: engineering-rules
description: Enforce architecture and engineering standards for this project. Use when writing services, controllers, modules, DTOs, Kafka consumers/producers, IOC ingestion pipelines, repositories, or any TypeScript code. Auto-applies when the user adds a feature, reviews code, refactors, or asks about project structure.
---

# Engineering Rules

Apply these rules to **all** code written or reviewed in this project. No exceptions.

## Architecture

* Never put business logic inside controllers.
* Services must have a single responsibility.
* Use pipeline-oriented architecture for IOC processing.
* Never insert IOC directly from fetchers into database.
* All ingestion must go through Kafka topics.
* Use repositories for DB access abstraction.
* Keep modules isolated and domain-oriented.
* Never couple websocket emission with core processing logic.

## IOC Data Handling

* Normalize all IOC values before persistence.
* Preserve original IOC value separately from normalized value.

## TypeScript

* Never use `any` in TypeScript.
* All DTOs must use Zod validation.

## Code Quality

* Use structured logging.
* Avoid god services larger than 300 lines.
* Prefer composition over inheritance.
* All async jobs must be retryable and idempotent.
