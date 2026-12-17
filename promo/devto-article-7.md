# dev.to article 7 — compare JSON files

**Publish**: dev.to → Create post
**Tags**: json, webdev, javascript, tools
**Goal**: point to `/json-diff`, `/guides/how-to-compare-two-json-files`, `/json-viewer`.

---

# How to compare two JSON files without getting lost in formatting noise

Comparing JSON files is harder than it looks. A newline, a reordered key or a different indentation style can make two documents look completely different in a text diff even when the data is identical.

That is why a structural diff is more useful than a raw text diff for JSON.

## Start with the question you are asking

There are two different comparisons:

1. **Text comparison**: did the bytes change?
2. **Structural comparison**: did a value, key or array item change?

Most JSON debugging needs the second one. If a formatter re-indented the file, the bytes changed but the data did not. If a key moved from `user_id` to `userId`, the formatting stayed clean but the data contract changed.

## The noise you should ignore

A useful JSON diff should not report these as meaningful changes:

- whitespace added by a formatter,
- object key order,
- indentation size,
- line ending changes,
- a trailing newline.

These are presentation differences. They matter for byte-level reproducibility, but they do not change the data model.

## The changes you do want

A structural diff should report:

- added and removed keys,
- changed primitive values,
- type changes such as `"42"` becoming `42`,
- array additions and removals,
- array reordering when order matters,
- changes inside nested objects.

The exact path matters. “`orders[2].total` changed from 42 to 45” is actionable. “Somewhere in the file changed” is not.

## Arrays are the hard part

Objects can usually be matched by key. Arrays cannot always be matched that way.

If every item has a stable `id`, match by that id. If the array is truly positional, compare by index. If neither is true, a diff tool has to make a choice, and you should know which choice it made.

Before comparing payloads, decide whether array order is meaningful:

- API lists often have unstable order;
- coordinate arrays, steps and ordered queues are position-sensitive;
- arrays of objects with ids should be compared by id.

## A practical workflow

When I compare two JSON documents, I use this order:

1. Validate both documents. Invalid JSON is not ready for comparison.
2. Inspect the top-level shape in a viewer.
3. Run a structural diff and read the paths first.
4. Compare by id for arrays when possible.
5. Recheck any change that looks like a formatting artefact.
6. Use a text diff only when the exact bytes matter.

The [JSON Diff Checker](https://www.shoulin.shop/json-diff) reports added, removed and changed values with their paths. The [JSON Viewer](https://www.shoulin.shop/json-viewer) is useful when you need to understand the structure before comparing.

## Why local comparison matters

JSON payloads often contain tokens, customer records and internal IDs. A browser-only diff means neither document is uploaded. You can confirm this with the network tab: the comparison runs in the page.

For the longer explanation, see [How to compare two JSON files](https://www.shoulin.shop/guides/how-to-compare-two-json-files).
