# dev.to article 8 — Expecting value line 1 column 1

**Publish**: dev.to → Create post
**Tags**: json, python, debugging, tools
**Goal**: point to `/guides/json-decode-error`, `/guides/requests-exceptions-jsondecodeerror`, `/api-response-inspector`, `/json-validator`, `/json-repair`.

---

# “Expecting value: line 1 column 1 (char 0)” usually is not a JSON problem

If you call `response.json()` in Python and get:

```text
requests.exceptions.JSONDecodeError: Expecting value: line 1 column 1 (char 0)
```

the parser is telling you something very specific: it looked at the first character of the body and found nothing it could start a JSON value with.

That does not mean your JSON object is almost valid. It often means the response was never JSON in the first place.

## What “line 1 column 1 char 0” really means

A JSON document has to start with one of these:

- `{` for an object
- `[` for an array
- `"` for a string
- a number
- `true`, `false` or `null`

Position zero means the parser stopped before it had read any of those. The most common bodies at that point are:

1. an empty string,
2. an HTML login page,
3. a single-page-app fallback page,
4. a proxy or WAF challenge page,
5. a plain-text error message.

All of them can arrive with HTTP 200, which is why this error is so confusing.

## Inspect the body before touching the parser

Before you change parsing code, print three things:

```python
import requests

response = requests.get(url)

print(response.status_code)
print(response.headers.get("Content-Type"))
print(repr(response.text[:200]))
```

The first 200 characters usually settle the question:

```text
'<!doctype html><html><head><title>Sign in</title>...'
```

That is an HTML page. A JSON parser cannot recover the API response from it. Fix the endpoint, session or redirect first.

```text
''
```

That is an empty body. Check whether the server returned 204, whether the request was redirected, or whether the endpoint expects a different method.

```text
'{"ok":true,"items":[]}'
```

That is JSON. If this is what you see but `response.json()` still fails, inspect encoding and the exact bytes before assuming the model is broken.

## `Content-Type` is a hint, not proof

An API can return `application/json` with an HTML error page. It can also return `text/plain` with a perfectly valid JSON document.

Use the header to guide the investigation, but let the first bytes decide. The same applies to an AI response wrapped in Markdown fences: it may look like JSON to a human, while a strict parser sees a backtick at position zero.

## Parse strictly, then repair only mechanical faults

There are two very different cases:

- **Mechanical JSON faults**: trailing commas, comments, single quotes, Python `True`, or a Markdown fence. These can often be repaired safely because the intended data is still present.
- **Wrong document**: HTML, empty body, login redirect, truncated AI output. These cannot be reconstructed from the text alone.

Do not solve a login redirect with a permissive parser. You will turn a clear response-layer bug into a silently wrong data object.

## A practical local workflow

When I see this error, I use this order:

1. Print status code, `Content-Type` and the first 200 characters.
2. Paste the body into [API Response Inspector](https://www.shoulin.shop/api-response-inspector) to see whether it is JSON, HTML or empty.
3. If it is JSON but fails syntax checks, run [JSON Validator](https://www.shoulin.shop/json-validator).
4. If the problem is a fence, a trailing comma or a Python literal, try [JSON Repair](https://www.shoulin.shop/json-repair).
5. If the body is HTML or empty, fix the request before parsing again.

The longer walkthrough is in [JSONDecodeError: line 1 column 1](https://www.shoulin.shop/guides/json-decode-error). For Requests-specific causes such as redirects and response inspection, see [requests.exceptions.JSONDecodeError](https://www.shoulin.shop/guides/requests-exceptions-jsondecodeerror).

## The short version

`Expecting value: line 1 column 1 (char 0)` means the parser never saw a JSON value. Look at the body first. If it is not JSON, no JSON tool can make it JSON; the real fix is upstream.
