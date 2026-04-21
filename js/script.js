const container = document.getElementById("content");
const links = document.querySelectorAll("nav a");
let url = "./partials/home.html";

const loadContent = (urlFeed) => {
    fetch(urlFeed)
    .then(response => response.text())
    .then(data => {
        container.innerHTML = data;
    })
    .catch(error => console.log(error));
};

const selectContent = (e) => {
    e.preventDefault();

    const href = e.target.getAttribute("href");

    loadContent(href);
};

links.forEach(link => {
    link.addEventListener("click", selectContent);
});

loadContent(url);