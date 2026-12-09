const input = document.getElementById("json-input");
const viewButton = document.getElementById("view-button");
const exampleButton = document.getElementById("example-button");
const copyButton = document.getElementById("copy-button");
const clearButton = document.getElementById("clear-button");
const statusLine = document.getElementById("status");
const tree = document.getElementById("tree");

const EXAMPLE = {
  id: 42,
  name: "DevTinyTools",
  localOnly: true,
  tags: ["viewer", "formatter", "json"],
  nested: { ok: true, count: null },
};

let formatted = "";

function setStatus(message, tone = "info") {
  statusLine.textContent = message;
  statusLine.className = `status ${tone === "info" ? "" : tone}`.trim();
}

function displayKey(key) {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
}

function textNode(text, className) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

function renderNode(name, value) {
  const row = document.createElement("div");
  row.append(textNode(displayKey(name), "key"), document.createTextNode(": "));

  if (value === null) {
    row.append(textNode("null", "null"));
    return row;
  }

  if (Array.isArray(value)) {
    const details = document.createElement("details");
    details.open = name === "$";
    const summary = document.createElement("summary");
    summary.textContent = `[${value.length}]`;
    details.append(summary);

    const children = document.createElement("div");
    children.className = "children";
    value.forEach((item, index) => children.append(renderNode(String(index), item)));
    details.append(children);

    row.replaceChildren(textNode(displayKey(name), "key"), document.createTextNode(": "), details);
    return row;
  }

  if (typeof value === "object") {
    const entries = Object.entries(value);
    const details = document.createElement("details");
    details.open = name === "$";
    const summary = document.createElement("summary");
    summary.textContent = `{${entries.length}}`;
    details.append(summary);

    const children = document.createElement("div");
    children.className = "children";
    entries.forEach(([key, item]) => children.append(renderNode(key, item)));
    details.append(children);

    row.replaceChildren(textNode(displayKey(name), "key"), document.createTextNode(": "), details);
    return row;
  }

  if (typeof value === "string") {
    row.append(textNode(JSON.stringify(value), "string"));
  } else if (typeof value === "number") {
    row.append(textNode(String(value), "number"));
  } else {
    row.append(textNode(String(value), "boolean"));
  }

  return row;
}

function viewJson() {
  const raw = input.value;

  if (!raw.trim()) {
    tree.replaceChildren();
    copyButton.disabled = true;
    formatted = "";
    setStatus("Paste a JSON document first.", "error");
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    formatted = JSON.stringify(parsed, null, 2);
    tree.replaceChildren(renderNode("$", parsed));
    copyButton.disabled = false;
    const bytes = new TextEncoder().encode(raw).length;
    setStatus(`JSON parsed · ${raw.length} chars · ${bytes} bytes`, "success");
  } catch (error) {
    tree.replaceChildren();
    copyButton.disabled = true;
    formatted = "";
    setStatus(error instanceof Error ? error.message : "Could not parse JSON.", "error");
  }
}

function loadExample() {
  input.value = JSON.stringify(EXAMPLE, null, 2);
  tree.replaceChildren();
  copyButton.disabled = true;
  formatted = "";
  setStatus("Example loaded. Press View JSON to build the tree.");
}

function clearAll() {
  input.value = "";
  tree.replaceChildren();
  copyButton.disabled = true;
  formatted = "";
  setStatus("");
}

async function copyFormatted() {
  if (!formatted) return;

  try {
    await navigator.clipboard.writeText(formatted);
    setStatus("Formatted JSON copied.", "success");
  } catch {
    setStatus("Could not copy. Select the input and copy manually.", "error");
  }
}

viewButton.addEventListener("click", viewJson);
exampleButton.addEventListener("click", loadExample);
copyButton.addEventListener("click", copyFormatted);
clearButton.addEventListener("click", clearAll);

input.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    viewJson();
  }
});
