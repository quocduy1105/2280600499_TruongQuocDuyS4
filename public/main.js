const API = "http://localhost:3000/posts";

async function loadPosts() {
  const res = await fetch(API);
  const posts = await res.json();

  const div = document.getElementById("posts");
  div.innerHTML = "";

  posts.forEach(p => {
    const el = document.createElement("div");
    el.style.border = "1px solid #ccc";
    el.style.margin = "10px";
    el.style.padding = "10px";

    if (p.isDeleted) {
      el.style.textDecoration = "line-through";
      el.style.color = "gray";
    }

    el.innerHTML = `
      <h3>${p.title}</h3>
      <button onclick="softDelete('${p.id}')">Xoá mềm</button>
    `;

    div.appendChild(el);
  });
}

async function addPost() {
  const title = document.getElementById("titleInput").value;

  const res = await fetch(API);
  const posts = await res.json();
  const maxId = posts.length ? Math.max(...posts.map(p => Number(p.id))) : 0;

  const newPost = {
    id: String(maxId + 1),
    title,
    views: 0,
    isDeleted: false
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newPost)
  });

  document.getElementById("titleInput").value = "";
  loadPosts();
}

async function softDelete(id) {
  await fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isDeleted: true })
  });
  loadPosts();
}

loadPosts();
