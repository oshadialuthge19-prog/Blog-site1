const form = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const formTitle = document.getElementById("formTitle");

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

// If we are editing, load existing data
if (id) {
  formTitle.innerText = "Edit Post";

  fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    .then(res => res.json())
    .then(post => {
      titleInput.value = post.title;
      bodyInput.value = post.body;
    });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newPost = {
    title: titleInput.value,
    body: bodyInput.value,
    userId: 1
  };

  // POST for new, PUT for edit
  fetch(
    id
      ? `https://jsonplaceholder.typicode.com/posts/${id}`
      : "https://jsonplaceholder.typicode.com/posts",
    {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost)
    }
  )
    .then(res => res.json())
    .then(data => {
      alert(id ? "Post updated!" : "Post created!");
      window.location.href = "index.html";
    });
});
