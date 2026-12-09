# dev.to article 3 — flagship pivot

**Publish**: dev.to → Create post
**Tags**: json, webdev, javascript, showdev
**Goal**: point directly to /fix-broken-json and the “bad JSON from APIs / AI” workflow.

---

# Your JSON is not “invalid”. It is usually one of six mechanical problems.

“Invalid JSON” is one of the least useful error messages in software. It compresses very different situations into the same sentence: an empty response body, an HTML login page, a UTF-8 BOM, a trailing comma, a markdown fence around model output, or a payload that was simply cut off.

I built a small browser-only workflow at [shoulin.shop/fix-broken-json](https://www.shoulin.shop/fix-broken-json) because I kept solving the same five problems by hand. This post is the decision tree behind it.

## 1. Position 0 means the parser read nothing

`Unexpected token '<' in JSON at position 0` is almost never a JSON syntax problem. The first byte was `<`, so the parser stopped immediately. That usually means a web page came back instead of JSON:

- an SPA fallback,
- a 404 or login page,
- a proxy error,
- a 200 response with HTML because the API path was wrong.

The fix is not to remove `<`. Print the first forty bytes and find out why the response is not JSON.

## 2. Empty body and truncated JSON are different

`Unexpected end of JSON input` sounds like “you cut off the end”. Sometimes it is, but not always. An empty body, whitespace-only input, a cut after `{"a":`, and an unterminated string all end up at different parser states.

The guide on [unexpected end of JSON input](https://www.shoulin.shop/guides/json-unexpected-end-of-json-input) compares six truncations across three engines. Only some produce that exact sentence.

## 3. The message changes with the language

The same broken document produces different words in V8, CPython and MySQL. A trailing comma is “Unexpected non-whitespace character after JSON” in one engine and “Illegal trailing comma before end of object” in another. The position also moves by one depending on whether the engine reports 0-based or 1-based columns.

This is why copying a fix from a Python traceback into a JavaScript debugger often feels wrong. The document is the same; the vocabulary is not.

## 4. LLM output fails for mechanical reasons

Models wrap JSON in markdown fences, add prose before it, use single quotes, write `True` or `None`, leave comments, and occasionally stop before the last brace. None of that changes the data. It changes the packaging.

A safe repair has to be mechanical: remove presentation, quote keys, normalise literals, close truncated structures, and report every change. It should never guess at values. The [LLM JSON repair guide](https://www.shoulin.shop/guides/repair-llm-json-output) lists the six failures I see most often.

## 5. Formatter output is not always lossless

This one surprises people. A formatter that parses through `JSON.parse` and writes back with `JSON.stringify` will change integers above 2^53. A 19-digit ID can come back with a different last digit because JavaScript stores numbers as doubles.

If an ID matters, send it as a string. The [precision guide](https://www.shoulin.shop/guides/why-json-numbers-lose-precision) shows the exact boundary and what changes in a round trip.

## 6. “Valid JSON” does not mean “correct data”

A syntax-valid document can still have the wrong fields, wrong types, or a value your application did not expect. Formatters and validators check syntax. Schema generators can infer a shape from a sample, but they cannot know your contract.

That distinction saves a lot of debugging time: fix syntax first, then validate meaning against your own rules.

## The workflow

The page I linked at the start turns this into three steps:

1. Look at the error and first bytes.
2. Repair mechanical faults in the browser.
3. Validate, format, or convert the result.

Everything runs locally, so pasting an internal payload does not upload it. If you hit a document that still fails, that is the feedback I want most.
