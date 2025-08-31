const imageContainerEl = document.querySelector(".image-container");
const images = document.querySelectorAll(".image-container img");

const prevEl = document.getElementById("prev");
const nextEl = document.getElementById("next");

let x = 0;
let timer;
const ROTATION_INTERVAL = 2000; // shortened to 2 second

prevEl.addEventListener("click", () => {
  x += 45;
  clearTimeout(timer);
  updateGallery();
});

nextEl.addEventListener("click", () => {
  x -= 45;
  clearTimeout(timer);
  updateGallery();
});

function updateGallery() {
  imageContainerEl.style.transform = `perspective(1000px) rotateY(${x}deg)`;
  timer = setTimeout(() => {
    x -= 45;
    updateGallery();
  }, ROTATION_INTERVAL);
}

// Zoom and pause on hover
images.forEach((img) => {
  img.onmouseenter = () => {
    clearTimeout(timer); // Pause rotation
    img.style.transform = "scale(1.5)";
    img.style.zIndex = "10";
  };

  img.onmouseleave = () => {
    img.style.transform = "scale(1)";
    img.style.zIndex = "1";
    timer = setTimeout(() => {
      x -= 45;
      updateGallery();
    }, ROTATION_INTERVAL); // Resume rotation
  };
});

updateGallery();
function changelight() {
  document.body.style.background = "white";
  document.body.style.color = "black";
}
function changedark() {
  document.body.style.background = "black";
  document.body.style.color = "white";
}
