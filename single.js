const postContainer = document.getElementById("post");

// Get ?id= from URL
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

// Load post
fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  .then(res => res.json())
  .then(post => {
    postContainer.innerHTML = `
      <h2>${post.title}</h2>
      <p>${post.body}</p>
      <a class="edit-btn" href="form.html?id=${post.id}">Edit Post</a>
    `;
  });
