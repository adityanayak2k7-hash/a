
API_KEY = "87ad90b4";

const searchtab = document.querySelector(".movie-search-tab");
const movieContainer = document.querySelector(".movie-container");
const Serachapp = document.querySelector(".Search");


function displayData(movies) {
    movieContainer.innerHTML = "";

    if (!movies) {
        movieContainer.innerHTML = "<p>No movies found</p>";
        return;
    }

    movies.forEach(movie => {
        const image = document.createElement('img');
        image.src = movie.Poster;
        image.style.width = "150px";
        image.style.margin = "10px";

        movieContainer.appendChild(image);
    });
}

async function Search(){
    let x = searchtab.value.trim();

    if(x===""){
        return ;
    }
    const url = `https://www.omdbapi.com/?s=${x}&apikey=${API_KEY}`;
    try{
    const randomData = await fetch(url);
    const data = await randomData.json();
    displayData(data.Search);
    }
    catch(e){
        movieContainer.innerHTML=="NIGGA WE DIDNT FOUND ANY SHI";
    }
}

Serachapp.addEventListener("click",Search);





















