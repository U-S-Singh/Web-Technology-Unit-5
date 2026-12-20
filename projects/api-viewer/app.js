const button = document.querySelector("#load");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

button.addEventListener("click", async () => {
  button.disabled = true;
  status.textContent = "Loading…";
  results.replaceChildren();
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=8");
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const posts = await response.json();
    for (const post of posts) {
      const article = document.createElement("article");
      const heading = document.createElement("h2");
      const body = document.createElement("p");
      heading.textContent = post.title;
      body.textContent = post.body;
      article.append(heading, body);
      results.append(article);
    }
    status.textContent = `Loaded ${posts.length} posts.`;
  } catch (error) {
    status.textContent = "Could not load posts. Check your connection and try again.";
    console.error(error);
  } finally { button.disabled = false; }
});