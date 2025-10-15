function getPostsCallback(callback) {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then(res => res.json())
    .then(data => {
      const sorted = data.sort((a, b) => b.title.length - a.title.length);
      callback(sorted);
    })
    .catch(err => console.error("Error in getPostsCallback:", err));
}

function getCommentsCallback(callback) {
  fetch("https://jsonplaceholder.typicode.com/comments")
    .then(res => res.json())
    .then(data => {
      const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
      callback(sorted);
    })
    .catch(err => console.error("Error in getCommentsCallback:", err));
}



function getUsersPromise() {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data =>
      data.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
      }))
    );
}


function getTodosPromise() {
  return fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json())
    .then(data => data.filter(todo => !todo.completed));
}



async function getPostsAsync() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return data.sort((a, b) => b.title.length - a.title.length);
}


async function getCommentsAsync() {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments");
  const data = await res.json();
  return data.sort((a, b) => a.name.localeCompare(b.name));
}


async function getUsersAsync() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  return data.map(user => ({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    phone: user.phone
  }));
}


async function getTodosAsync() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  return data.filter(todo => !todo.completed);
}



console.log("=== Callbacks ===");
getPostsCallback(result => {
  console.log("Posts sorted by title length (callback):");
  console.log(result.slice(0, 5)); 
});

getCommentsCallback(result => {
  console.log("\nComments sorted by author name (callback):");
  console.log(result.slice(0, 5));
});


console.log("\n=== Promises ===");
getUsersPromise()
  .then(result => {
    console.log("Users with selected fields (promise):");
    console.log(result);
  })
  .catch(err => console.error(err));

getTodosPromise()
  .then(result => {
    console.log("\nTodos (completed = false) (promise):");
    console.log(result.slice(0, 10));
  })
  .catch(err => console.error(err));


console.log("\n=== Async/Await ===");
(async () => {
  try {
    const posts = await getPostsAsync();
    console.log("Posts sorted by title length (async/await):");
    console.log(posts.slice(0, 5));

    const comments = await getCommentsAsync();
    console.log("\nComments sorted by author name (async/await):");
    console.log(comments.slice(0, 5));

    const users = await getUsersAsync();
    console.log("\nUsers with selected fields (async/await):");
    console.log(users);

    const todos = await getTodosAsync();
    console.log("\nTodos (completed = false) (async/await):");
    console.log(todos.slice(0, 10));
  } catch (error) {
    console.error("Error in async/await block:", error);
  }
})();
