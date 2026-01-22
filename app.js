const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");
const btnGroup = document.querySelector(".btn-group");
let keyword = "birds";
let page = 1;
const accessKey = "QaMbBAeRTf3EYFUPltmbVjezwrS79lM_tuwQx-ouzec";

async function searchImage(params) {
  keyword = searchBox.value;
  const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;
  const response = await fetch(url);
  const data = await response.json();

  if (page === 1) {
    searchResult.innerHTML = "";
  }
  const results = data.results;

  results.map((result) => {
    const image = document.createElement("img");
    image.src = result.urls.small;
    const imageLink = document.createElement("a");
    imageLink.href = result.links.html;
    imageLink.target = "_blank"; // for new tab

    imageLink.appendChild(image);
    searchResult.appendChild(imageLink);
  });
  showMoreBtn.style.display = "block";
  btnGroup.style.display = "block";
  btnGroup.style.display = "flex";
  btnGroup.style.alignItems = "center";
}
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  searchImage();
});

showMoreBtn.addEventListener("click", () => {
  page++;
  searchImage();
});

function pages(val) {
  page = val;
}

for (let i = 1; i <= 6; i++) {
  document.querySelector(`#btn-${i}`).addEventListener("click", () => {
    searchResult.innerHTML = "";
    pages(i);
    searchImage();
  });
}
