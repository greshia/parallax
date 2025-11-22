document.addEventListener("scroll", () => {
    const img = document.querySelector(".js-parallax");
    const scrollY = window.scrollY;

    img.style.transform = 'translateY(${scrollY * 0.3}px)';
});


function crearFlor() {
  const flor = document.createElement("div");
  flor.classList.add("flor");
  flor.innerHTML = "🌸";
  flor.style.left = Math.random() * window.innerWidth + "px";
  flor.style.animationDuration = (Math.random() * 3 + 3) + "s"; 
  flor.style.opacity = Math.random();

  document.body.appendChild(flor);

  setTimeout(() => {
    flor.remove();
  }, 6000);
}

setInterval(crearFlor, 400);


