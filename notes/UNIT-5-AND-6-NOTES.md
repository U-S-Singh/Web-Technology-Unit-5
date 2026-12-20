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
Handle network failures and non-success HTTP responses. Do not put private API keys in frontend JavaScript.

## Promises
A Promise represents a future result. Its states are pending, fulfilled, and rejected. Use `try/catch` around awaited operations to handle errors.

## Git essentials
- `git init` — initialize a repository.
- `git status` — inspect working-tree changes.
- `git add .` — stage changes.
- `git commit -m "message"` — create a commit.
- `git branch` — list branches.
- `git switch -c feature-name` — create and switch branches.
- `git pull` — fetch and integrate remote changes.
- `git push` — publish commits.
- `git clone URL` — copy a remote repository locally.

## Collaboration workflow
Create a feature branch, make focused commits, push the branch, open a pull request, review changes, and merge after checks pass.

## Deployment checklist
1. Verify all assets and links.
2. Test responsive layouts.
3. Check browser console and network errors.
4. Keep secrets out of source control.
5. Configure the hosting provider and publish the correct directory.
6. Test the public URL after deployment.
