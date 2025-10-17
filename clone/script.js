document.addEventListener("DOMContentLoaded", function () {
  // Atualiza o ano no rodapé
  document.getElementById("year").textContent = new Date().getFullYear();

  // MENU MOBILE
  const burger = document.getElementById("burger");
  const mainNav = document.getElementById("mainNav");
  burger.addEventListener("click", () => mainNav.classList.toggle("open"));

  // CARRINHO SIMPLIFICADO → WhatsApp
  const cartButtons = document.querySelectorAll(".add-to-cart");
  cartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.parentElement.parentElement.querySelector("h3").textContent;
      const msg = `Olá! Gostaria de comprar o produto: ${productName}`;
      const phone = "5589999999999"; // Substitua pelo seu número
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
    });
  });

  // =====================
  // CARROSSEL (Slider)
  // =====================
  const track = document.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const nextBtn = document.querySelector(".carousel .next");
  const prevBtn = document.querySelector(".carousel .prev");
  const dotsNav = document.querySelector(".carousel-dots");

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    if (i === 0) dot.classList.add("active");
    dotsNav.appendChild(dot);
  });

  const dots = Array.from(dotsNav.children);
  let current = 0;

  function updateCarousel(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  nextBtn.addEventListener("click", () => {
    current = (current + 1) % slides.length;
    updateCarousel(current);
  });

  prevBtn.addEventListener("click", () => {
    current = (current - 1 + slides.length) % slides.length;
    updateCarousel(current);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      current = index;
      updateCarousel(current);
    });
  });

  // Auto-slide
  setInterval(() => {
    current = (current + 1) % slides.length;
    updateCarousel(current);
  }, 5000);
});

// Carrega produtos do localStorage
document.addEventListener("DOMContentLoaded", function() {
  const grid = document.getElementById("productGrid");
  const products = JSON.parse(localStorage.getItem("products")) || [];

  products.forEach(p => {
    const card = document.createElement("article");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price-row">
          <span class="price">${p.price}</span>
          <button class="btn small add-to-cart">Adicionar</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Resto do seu JS (carrinho, carrossel, etc)
});

