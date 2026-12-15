# dev.to article 6 — exact error query cluster

**Publish**: dev.to → Create post
**Tags**: json, python, webdev, tools
**Goal**: point to `/json-errors`, `/guides/no-json-object-could-be-decoded`, `/guides/requests-exceptions-jsondecodeerror`, `/guides/json-parse-error` and core tools.

---

# No JSON object could be decoded, JSONDecodeError and parse errors: a practical triage guide

Search Console often shows a boring list of error strings. That list is useful: those strings are the questions people actually ask.

The ones I see most often are:

- `no json object could be decoded`
- `requests.exceptions.JSONDecodeError`
- `json parse error`
- `unexpected end of json input`

They look like four versions of the same bug. They are not. Each one points to a different parser state, and treating them as identical wastes time.

## Start with the bytes, not the error message

Before editing braces, print the first forty characters and the length of the body:

```python
body = response.text
print(len(body))
print(repr(body[:40]))
```

Three common results:

- Length zero: there is no JSON to parse. Fix the request or response handling.
- Starts with `<html` or `<!doctype`: you received a login page, error page or SPA fallback.
- Starts with `{` or `[`: now you can debug JSON syntax.

I put the full decision tree in the [JSON Errors hub](https://www.shoulin.shop/json-errors). It groups the guides by exact parser message and links to the right local tool.

## “No JSON object could be decoded” usually means parsing never started

This wording is common in older Python and simplejson stacks. Modern CPython usually says `Expecting value: line 1 column 1 (char 0)`.

Both mean the parser could not read a value at the first character. Typical causes:

- empty response body,
- HTML instead of JSON,
- a copied `data = {...}` assignment,
- a byte-order mark or encoding mismatch.

The word “object” is historical. A valid top-level JSON value could also be an array, string or number.

See [No JSON object could be decoded](https://www.shoulin.shop/guides/no-json-object-could-be-decoded) for the full checklist.

## `requests.exceptions.JSONDecodeError` is a response-layer clue

Requests raises this when `response.json()` receives a body that is not JSON. The exception is about the response body, not necessarily about your parser configuration.

Check:

```python
response = requests.get(url)
print(response.status_code)
print(response.url)
print(response.headers.get("content-type"))
print(repr(response.text[:40]))
```

A 200 status code does not guarantee JSON. Redirects to sign-in, WAF challenges and SPA fallbacks often return HTML with HTTP 200.

The guide [requests JSONDecodeError: Causes and Fix](https://www.shoulin.shop/guides/requests-exceptions-jsondecodeerror) walks through those cases.

## “JSON parse error” is a category, not a diagnosis

A parse error means a strict parser rejected the text. It does not tell you whether the data is semantically correct.

A valid document can still have the wrong fields or wrong types. An invalid document might only have a trailing comma.

Use this order:

1. Read the exact message.
2. Inspect the first bytes.
3. Repair only mechanical syntax faults.
4. Require a strict parse at the end.
5. Validate the contract separately.

The [JSON Parse Error guide](https://www.shoulin.shop/guides/json-parse-error) includes a message-to-cause table.

## “Unexpected end of JSON input” is often an empty body

This message means the parser reached the end of the input while still expecting a value. That can happen with a truncated document, but in practice an empty response body is extremely common.

Check the response length before counting braces. If the body is empty, no repair tool can reconstruct the missing payload.

## Use local tools after the diagnosis

Once you know what kind of failure you have:

- Use [API Response Inspector](https://www.shoulin.shop/api-response-inspector) to classify a pasted response.
- Use [JSON Validator](https://www.shoulin.shop/json-validator) for a strict syntax check.
- Use [JSON Repair](https://www.shoulin.shop/json-repair) only for mechanical faults.
- Use [JSON Viewer](https://www.shoulin.shop/json-viewer) when you need to understand structure.

Everything runs locally in the browser. The error strings are public, but your payload does not need to be.
