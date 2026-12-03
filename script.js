var countDownDate = new Date("Dec 6, 2026 17:00:00").getTime();
var x = setInterval(function () {
  var now = new Date().getTime();
  var distance = countDownDate - now;
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);
  document.getElementById("timer").innerHTML =
    days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("timer").innerHTML = "STOP HACKATHON!";
  }
}, 1000);

var vid = document.getElementById("background-video");
if (vid) {
  vid.playbackRate = 0.6;
}

setInterval(function () {
  var logo = document.getElementById("logo");
  if (!logo) return;
  logo.classList.add("logo-animate");
  setTimeout(function () {
    logo.classList.remove("logo-animate");
  }, 5000);
}, 30000);

document.addEventListener("DOMContentLoaded", function () {
  var sponsorImages = [
    "./Sponsors/bmw-group.png",
    "./Sponsors/big-belly.png",
    "./Sponsors/cartofisserie.png",
    "./Sponsors/cloudflight.png",
    "./Sponsors/cluj-startups.png",
    "./Sponsors/csi.png",
    "./Sponsors/digital-fullstack.png",
    "./Sponsors/finshape.png",
    "./Sponsors/innovation-labs.png",
    "./Sponsors/jost-romania.png",
    "./Sponsors/meat-inc.png",
    "./Sponsors/pfeiffer-vacuum.png",
    "./Sponsors/saimon.png",
    "./Sponsors/sas.png",
    "./Sponsors/spartan.png"
  ];

  var currentImageIndex = 0;
  var carousel = document.querySelector(".carousel");
  var carouselImage = document.getElementById("carousel-image");
  var AUTO_INTERVAL_MS = 45000;
  var autoTimer = null;

  function showImage(index) {
    var imagePath = sponsorImages[index];
    if (carousel) {
      if (imagePath === "./Sponsors/bmw-group.png") {
        carousel.classList.add("carousel-wide");
      } else {
        carousel.classList.remove("carousel-wide");
      }
    }
    carouselImage.src = imagePath;

    carouselImage.onerror = function () {
      console.error("Failed to load image: " + imagePath);
      carouselImage.src = "./Sponsors/placeholder.png";
    };
  }

  function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % sponsorImages.length;
    showImage(currentImageIndex);
  }

  function prevImage() {
    currentImageIndex =
      (currentImageIndex - 1 + sponsorImages.length) % sponsorImages.length;
    showImage(currentImageIndex);
  }

  function startAutoAdvance() {
    stopAutoAdvance();
    autoTimer = setInterval(nextImage, AUTO_INTERVAL_MS);
  }

  function stopAutoAdvance() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function resetAutoAdvance() {
    startAutoAdvance();
  }

  showImage(currentImageIndex);
  startAutoAdvance();

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.keyCode === 39) {
      nextImage();
      resetAutoAdvance();
    } else if (e.key === "ArrowLeft" || e.keyCode === 37) {
      prevImage();
      resetAutoAdvance();
    }
  });

  var prevBtn = document.getElementById("carousel-prev");
  var nextBtn = document.getElementById("carousel-next");

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevImage();
      resetAutoAdvance();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextImage();
      resetAutoAdvance();
    });
  }

  var topLogos = document.querySelectorAll(".top-logo");

  function animateSingleLogo(logo, delay) {
    setTimeout(function () {
      logo.classList.add("logo-animate");
      setTimeout(function () {
        logo.classList.remove("logo-animate");
      }, 5000);
    }, delay);
  }

  function animateTopLogos() {
    for (var i = 0; i < topLogos.length; i++) {
      animateSingleLogo(topLogos[i], i * 600);
    }
  }

  setInterval(animateTopLogos, 600000);
  animateTopLogos();
});
