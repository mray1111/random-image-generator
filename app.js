const imageContainerEl = document.querySelector(".img-container");
const showBtn = document.querySelector(".btn2");   // Show button
const loadMoreBtn = document.querySelector(".btn"); // Load More button
const inputEl = document.querySelector(".input");

let currentCount = 0;

// ---------------------------
// SHOW BUTTON FUNCTION
// ---------------------------
showBtn.addEventListener("click", () => {
    let imgNum = parseInt(inputEl.value);

    // Validate input
    if (isNaN(imgNum) || inputEl.value.trim() === "") {
        imgNum = 10;   // default images
    } else if (imgNum < 1) {
        imgNum = 1;    // minimum
    }

    // Clear previous images
    imageContainerEl.innerHTML = "";
    currentCount = imgNum;

    addNewImage(imgNum);
});


// ---------------------------
// ENTER KEY SUPPORT
// ---------------------------
inputEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        showBtn.click();
    }
});


// ---------------------------
// ADD X NUMBER OF IMAGES
// ---------------------------
function addNewImage(n) {
    for (let i = 0; i < n; i++) {
        const newImgEl = document.createElement("img");
        newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random()*5000)}`;
        newImgEl.alt = "RandomImage";
        imageContainerEl.appendChild(newImgEl);
    }
}


// ---------------------------
// LOAD MORE BUTTON FUNCTION
// ---------------------------
loadMoreBtn.addEventListener("click", () => {
    addNewImage(3);  // add 3 more
    currentCount += 3;
});
