# dev.to article 5 — JSON file, lint and beautifier cluster

**Publish**: dev.to → Create post
**Tags**: json, webdev, javascript, tools
**Goal**: point to `/guides/what-is-a-json-file`, `/json-formatter`, `/json-validator` and `/json-viewer`.

---

# JSON file, JSON lint, JSON beautifier: what do these terms actually mean?

A JSON file is easy to recognize and surprisingly easy to misunderstand. I often see people search for a JSON beautifier when they need a validator, or call a tool a JSON linter when the real problem is that the response is an HTML login page.

These tools overlap, but they answer different questions:

- Is this text a JSON document at all?
- If it is JSON, is the syntax valid?
- If it is valid, can I read its structure?
- Do the values match the contract my application expects?

Here is the decision tree I use.

## First: is it actually a JSON file?

A JSON file is a plain-text document containing exactly one JSON value: an object, array, string, number, boolean or null. The usual extension is `.json`, but the extension is only a name. The content is what matters.

If the body starts with `<html` or `<!doctype`, the server returned HTML. That often means the API path was wrong, the session expired, or a proxy/WAF intercepted the request. No formatter can fix that, and a repair tool should not pretend to.

I wrote a longer explanation in [What is a JSON file?](https://www.shoulin.shop/guides/what-is-a-json-file). It covers the five value types, why JSON is not JavaScript, and why JSONL is a different format.

## JSON lint and JSON validator are mostly the same check

`json lint` and `jsonlint` are common search terms for a strict syntax check. A JSON validator parses the document with a strict parser and reports the first place parsing stops.

It checks grammar:

- double-quoted keys and strings,
- no trailing commas,
- no comments,
- exactly one top-level value,
- values limited to strings, numbers, booleans, null, arrays and objects.

It does **not** check whether the payload is semantically correct. A document can be valid JSON and still contain the wrong fields, a negative total or an ID sent as a number where your API expects a string.

Use the [JSON Validator](https://www.shoulin.shop/json-validator) when you need a clear yes/no answer about syntax, with the reported line and column.

## A JSON beautifier changes presentation, not meaning

A beautifier, formatter and pretty-printer are effectively the same tool for most developers. It parses the document and prints it again with consistent indentation.

The useful part is not the extra whitespace. It is that a parser had to accept the input before it could format it. A tool that can beautify anything by string manipulation may hide invalid syntax instead of revealing it.

Formatting is still not perfectly lossless in JavaScript. Integers above `2^53` lose precision when parsed as numbers, numeric-looking keys can be reordered, and duplicate keys collapse to the last value. Those are engine behaviours, not formatting options.

Use the [JSON Formatter & Beautifier](https://www.shoulin.shop/json-formatter) when you want readable indentation, validation and a downloadable result.

## A viewer answers a different question

Formatting a large nested payload can still leave you with a wall of text. A viewer lets you collapse branches and follow the path you care about.

Use the [JSON Viewer](https://www.shoulin.shop/json-viewer) when the question is “what is inside this document?” rather than “make this document look nicer.”

A practical sequence is:

1. Inspect the first bytes. If they are HTML, stop.
2. Parse the document strictly.
3. View the structure as a tree.
4. Format a copy for a ticket or editor.
5. Validate against a real schema when the contract matters.

## JSONL is not one JSON document

JSON Lines, or NDJSON, stores one independent JSON document per line. That is useful for logs and event streams, but a strict JSON parser will reject the file because it sees content after the first top-level value.

If you want to inspect JSONL as one JSON document, wrap the lines in an array first. Otherwise, treat each line as its own document.

## The short version

- Need to know what a JSON file is? Start with the [guide](https://www.shoulin.shop/guides/what-is-a-json-file).
- Need a syntax check? Use the [validator](https://www.shoulin.shop/json-validator).
- Need readable indentation? Use the [formatter](https://www.shoulin.shop/json-formatter).
- Need to understand structure? Use the [viewer](https://www.shoulin.shop/json-viewer).
- Need to check business rules? Use a schema validator and your application's tests.

Everything linked here runs locally in the browser. The payload is not uploaded, stored or used to train anything.
