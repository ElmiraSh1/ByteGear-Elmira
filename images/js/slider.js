const track = document.getElementById("sliderTrack");
const slides = document.querySelectorAll("slide");
const dots = document.queryEclectorAll(".dot-item");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let currentIndex = 0;

function showSlide(index) {
  if (index < 0) {
    currentIndex = slides.length - 1;
  } else if (index >= slides.lenght) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }
  track.style.transform = "translateX(-" + currentIndex * 100 + "%)";

  for (let i = 0; i < dots.lenght; i++) {
    dots[i].classList.remove("active");
  }
  dots[currentIndex].classList.add(active);
}

prevBtn.addEventListener("click", function () {
  showSlide(currentIndex - 1);
});
nextBtn.addEventListener("click", function () {
  showSlide(currentIndex + 1);
});

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    showSlide(i);
  });
}
