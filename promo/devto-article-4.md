# dev.to article 4 — viewer/formatter pivot

**Publish**: dev.to → Create post
**Tags**: json, webdev, javascript, tools
**Goal**: point directly to /json-viewer and target “online json viewer and formatter”.

---

# Stop reading JSON as a wall of text: view, validate, and format it in one place

Most JSON workflows start with the same mistake: pasting a response into a formatter, pressing a button, and hoping the output is easier to read than the input.

For a short object, that is fine. For a real API response with nested arrays, nullable fields, long IDs, and five layers of objects, a formatted wall of text is still a wall of text.

I built an [online JSON viewer and formatter](https://www.shoulin.shop/json-viewer) that keeps the document as a tree while still giving you a clean formatted view. Everything runs in the browser; the payload is not uploaded.

## Why a tree matters

When you are debugging a response, the first question is rarely “what does the whole document look like?” It is usually:

- which object contains the field I care about,
- whether an array always has the same shape,
- where a null or empty value appears,
- whether a nested object is missing a key.

A tree view answers those questions faster because you can collapse the branches you do not care about and open only the path you are investigating. Formatting is still useful, but it should not be the only view.

## Validate before you pretty-print

A formatter that parses first has an important side effect: it fails when the input is not valid JSON. That is a feature. It is better to see a parse error than to believe you formatted a document that is just a truncated string with braces around it.

The viewer parses the input, reports the error, and only builds the tree after the document is valid. That keeps “this is syntactically JSON” separate from “this data is what I expected”.

## Formatting is not the same as inspecting

Pretty-printing changes whitespace. It does not explain structure. It also does not tell you that an ID became a different number because JavaScript parsed it as a double.

If you work with 19-digit IDs, timestamps, or values that came from another language, keep the original text available. The point of a viewer is to help you inspect the document, not to silently rewrite its meaning.

## A practical workflow

When I get an unfamiliar payload, I now use this order:

1. Paste it into the viewer and parse it once.
2. Open the tree and look at the top-level keys.
3. Collapse large branches and expand only the suspicious ones.
4. Format a copy when I need to paste it into a ticket or editor.
5. Run a separate validator or schema tool if the contract matters.

The page also has a loadable example, so you can try the interaction without pasting internal data.

## Local-only is part of the feature

JSON often contains customer records, internal IDs, tokens, or at least enough information to make people uncomfortable uploading it to a random site. A viewer that runs client-side removes that concern. If you want to check the behavior yourself, open developer tools and watch the network tab: the document stays in the page.

Try the [JSON viewer and formatter](https://www.shoulin.shop/json-viewer). If you regularly debug nested API responses, the tree view is usually the part you did not know you were missing.
