const postsContainer = document.getElementById("posts");

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(posts => {
    posts.forEach(post => {
      postsContainer.innerHTML += `
        <div class="card">
          <h3>${post.title}</h3>
          <p>${post.body.substring(0, 100)}...</p>
          <a href="post.html?id=${post.id}">Read More</a>
        </div>
      `;
    });
  });
