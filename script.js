(function () {
  function hasClass(el, className) {
    if (!el || !el.className) return false;
    var classes = el.className.split(/\s+/);
    for (var i = 0; i < classes.length; i++) {
      if (classes[i] === className) {
        return true;
      }
    }
    return false;
  }

  function addClass(el, className) {
    if (!el || hasClass(el, className)) return;
    if (el.className) {
      el.className = el.className + " " + className;
    } else {
      el.className = className;
    }
  }

  function removeClass(el, className) {
    if (!el || !el.className) return;
    var classes = el.className.split(/\s+/);
    var kept = [];
    for (var i = 0; i < classes.length; i++) {
      if (classes[i] && classes[i] !== className) {
        kept.push(classes[i]);
      }
    }
    el.className = kept.join(" ");
  }

  function getElementsByClass(className) {
    if (document.getElementsByClassName) {
      return document.getElementsByClassName(className);
    }
    var all = document.getElementsByTagName("*");
    var matched = [];
    for (var i = 0; i < all.length; i++) {
      if (hasClass(all[i], className)) {
        matched.push(all[i]);
      }
    }
    return matched;
  }

  function addEvent(target, type, handler) {
    if (!target) return;
    if (target.addEventListener) {
      target.addEventListener(type, handler, false);
    } else if (target.attachEvent) {
      target.attachEvent("on" + type, handler);
    }
  }

  function supportsCssFilter() {
    try {
      var el = document.createElement("div");
      var hasWebkit = typeof el.style.webkitFilter === "string";
      var hasStd = typeof el.style.filter === "string";
      if (!hasWebkit && !hasStd) {
        return false;
      }
      if (hasWebkit) {
        el.style.webkitFilter = "brightness(0.5)";
      }
      if (hasStd) {
        el.style.filter = "brightness(0.5)";
      }
      return Boolean(el.style.webkitFilter || el.style.filter);
    } catch (err) {
      return false;
    }
  }

  if (document.documentElement && !supportsCssFilter()) {
    addClass(document.documentElement, "no-css-filter");
  }

  var countDownDate = new Date(2026, 11, 6, 17, 0, 0).getTime();
  var countdownInterval = null;

  function updateTimer() {
    var timerEl = document.getElementById("timer");
    if (!timerEl) return;

    var now = new Date().getTime();
    var distance = countDownDate - now;

    if (distance < 0) {
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }
      timerEl.innerHTML = "STOP HACKATHON!";
      return;
    }

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    timerEl.innerHTML =
      days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
  }

  var initialized = false;

  function init() {
    if (initialized) return;
    initialized = true;

    updateTimer();
    if (countDownDate - new Date().getTime() >= 0) {
      countdownInterval = setInterval(updateTimer, 1000);
    }

    var vid = document.getElementById("background-video");
    if (vid) {
      var applyPlaybackRate = function () {
        try {
          vid.playbackRate = 0.6;
        } catch (err) {}
      };

      try {
        vid.muted = true;
      } catch (err) {}

      applyPlaybackRate();
      addEvent(vid, "loadedmetadata", applyPlaybackRate);
      addEvent(vid, "play", applyPlaybackRate);

      try {
        if (typeof vid.play === "function") {
          var playResult = vid.play();
          if (playResult && typeof playResult.then === "function") {
            playResult.then(function () {}, function () {});
          }
        }
      } catch (err) {}
    }

    setInterval(function () {
      var logo = document.getElementById("logo");
      if (!logo) return;
      addClass(logo, "logo-animate");
      setTimeout(function () {
        removeClass(logo, "logo-animate");
      }, 5000);
    }, 30000);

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
    var carousel = getElementsByClass("carousel")[0] || null;
    var carouselImage = document.getElementById("carousel-image");
    var AUTO_INTERVAL_MS = 45000;
    var autoTimer = null;

    function showImage(index) {
      var imagePath = sponsorImages[index];
      if (carousel) {
        if (imagePath === "./Sponsors/bmw-group.png") {
          addClass(carousel, "carousel-wide");
        } else {
          removeClass(carousel, "carousel-wide");
        }
      }
      if (!carouselImage) return;

      carouselImage.onerror = function () {
        carouselImage.onerror = null;
        if (typeof console !== "undefined" && console && typeof console.error === "function") {
          console.error("Failed to load image: " + imagePath);
        }
        carouselImage.src = "./Sponsors/placeholder.png";
      };
      carouselImage.src = imagePath;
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

    addEvent(document, "keydown", function (e) {
      e = e || window.event;
      var keyCode = e.keyCode || e.which;
      if (e.key === "ArrowRight" || keyCode === 39) {
        nextImage();
        resetAutoAdvance();
      } else if (e.key === "ArrowLeft" || keyCode === 37) {
        prevImage();
        resetAutoAdvance();
      }
    });

    var prevBtn = document.getElementById("carousel-prev");
    var nextBtn = document.getElementById("carousel-next");

    if (prevBtn) {
      addEvent(prevBtn, "click", function () {
        prevImage();
        resetAutoAdvance();
      });
    }
    if (nextBtn) {
      addEvent(nextBtn, "click", function () {
        nextImage();
        resetAutoAdvance();
      });
    }

    var topLogos = getElementsByClass("top-logo");

    function animateSingleLogo(logo, delay) {
      setTimeout(function () {
        addClass(logo, "logo-animate");
        setTimeout(function () {
          removeClass(logo, "logo-animate");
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
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    init();
  } else {
    addEvent(document, "DOMContentLoaded", init);
    addEvent(window, "load", init);
  }
})();
