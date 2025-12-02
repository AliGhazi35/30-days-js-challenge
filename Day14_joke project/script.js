let btn = document.getElementById("Gen-btn");
let result_show = document.getElementById("joke-result");

async function getJoke() {
    try {
        // Show loading immediately
        result_show.textContent = "Loading joke... 😂";

        let response = await fetch("https://v2.jokeapi.dev/joke/Any?type=single&safe-mode");
        let data = await response.json();

        result_show.textContent = data.joke;
    } catch (error) {
        result_show.textContent = "Oops! Something went wrong. Please try again.";
        console.error("Error fetching joke:", error);
    }
}

btn.onclick = () => {
    getJoke();
}
