
// so much empty


// DOM Elements
const postList = document.getElementById("postList");
const fetchButton = document.getElementById("fetchButton");
const error = document.getElementById("error");

const postForm = document.getElementById("postForm");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");

const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");


// API
const api = "https://jsonplaceholder.typicode.com/posts";


// Store Posts
let posts = [];
let createdPosts = [];


// Display Posts
function displayPosts(postsToDisplay) {
    postList.innerHTML = "";

    postsToDisplay.forEach((post) => {
        postList.innerHTML += `
            <div>
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `;
    });
}


// Fetch and Process Posts
function processPosts(api) {

    fetch(api)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            return response.json();
        })

        .then((postsFromAPI) => {
            posts = postsFromAPI;

            displayPosts(createdPosts.concat(posts));

            console.log(posts);
        })

        .catch((error) => {
            console.error("Error fetching the data: ", error);
            error.innerHTML = "Error fetching posts.";
        });

}


// Create New Post
function createPost(api) {

    fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: titleInput.value,
            body: bodyInput.value,
            userId: 1
        })
    })

        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            return response.json();
        })

        .then((newPost) => {
            createdPosts.push(newPost);

            displayPosts(createdPosts.concat(posts));

            formSuccess.innerHTML = "Post created successfully!";

            postForm.reset();

            console.log(newPost);
        })

        .catch((error) => {
            console.error("Error creating the post: ", error);
            formError.innerHTML = "Error creating post.";
        });

}


// Event Listeners
fetchButton.addEventListener("click", () => processPosts(api));

postForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formError.innerHTML = "";
    formSuccess.innerHTML = "";

    createPost(api);
});
