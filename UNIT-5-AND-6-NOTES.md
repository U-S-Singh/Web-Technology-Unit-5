# Unit 5 — Data, APIs, Git and Deployment

## JSON
JSON is a text format for structured data. It supports objects, arrays, strings, numbers, booleans, and null. Use `JSON.parse()` to parse JSON text and `JSON.stringify()` to serialize JavaScript values.

## APIs
An API defines how software systems communicate. A web API commonly exposes resources through HTTP endpoints and returns JSON.

## Fetch and async/await
```js
async function loadData() {
  const response = await fetch("https://example.com/api/items");
  if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
  return response.json();
}
```
Handle network failures and non-success HTTP responses. Never put private API keys in frontend JavaScript.

## Promises
A Promise represents a future result. Its states are pending, fulfilled, and rejected. Use try/catch around awaited operations to handle errors.

## Git essentials
- `git init` initializes a repository.
- `git status` inspects changes.
- `git add .` stages changes.
- `git commit -m "message"` creates a commit.
- `git switch -c feature-name` creates and switches to a branch.
- `git pull` fetches and integrates remote changes.
- `git push` publishes commits.
- `git clone URL` copies a remote repository locally.

## Collaboration workflow
Create a feature branch, make focused commits, push the branch, open a pull request, review changes, and merge after checks pass.

## Deployment checklist
Verify assets and links, test responsive layouts, check browser console/network errors, keep secrets out of source control, publish the correct directory, and test the public URL.