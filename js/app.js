const WHATSAPP_NUMBER = "5493517070421"; // Reemplazá por tu número con código de país (sin + ni espacios)

const products = [
  {
    id: "caja-navidad-led",
    category: "navidad",
    badge: "Temporada Navideña",
    title: "Cajita Calada 8×8×8 cm + Luz LED",
    description: "Cortada en MDF de 3 mm con detalle Feliz Navidad e iluminación LED cálida lista para regalar.",
    priceLabel: "$6.500",
    quoteOption: "Cajitas Navideñas LED (8x8x8 cm - $6.500)",
    image: "assets/caja-navidad-led.jpeg"
  },
  {
    id: "carrusel-eventos",
    category: "alquiler",
    badge: "Alquiler Eventos",
    title: "Carrusel Giratorio Portacupcakes",
    description: "Estructura encastrable para mesa dulce o candy bar, ideal para cumpleaños y fiestas temáticas.",
    priceLabel: "Consultar alquiler",
    quoteOption: "Alquiler de Carrusel / Pochoclera / Candy Bar",
    image: ""
  },
  {
    id: "pochoclera-candybar",
    category: "alquiler",
    badge: "Alquiler + Souvenir",
    title: "Carrito Pochoclero y Cajitas",
    description: "Carrito grande para alquiler en eventos y cajitas individuales personalizadas para souvenirs.",
    priceLabel: "Pack / Alquiler",
    quoteOption: "Alquiler de Carrusel / Pochoclera / Candy Bar",
    image: ""
  },
  {
    id: "cotillon-personalizado",
    category: "personalizado",
    badge: "A medida",
    title: "Cake Toppers, Llaveros y Cotillón",
    description: "Piezas caladas y grabadas con nombres, edades, escudos o frases especiales para cada festejo.",
    priceLabel: "Por cantidad",
    quoteOption: "Souvenirs / Cake Toppers / Cotillón Personalizado",
    image: ""
  }
];

const catalogGrid = document.getElementById("catalogGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderCatalog(filter = "all") {
  const filtered = filter === "all"
    ? products
    : products.filter((item) => item.category === filter);

  catalogGrid.innerHTML = filtered.map((item) => {
    const visualContent = item.image
      ? `<span class="visual-badge">${item.badge}</span><img src="${item.image}" alt="${item.title}" />`
      : `<span class="visual-badge">${item.badge}</span><span style="font-size:2rem;color:#fbbf24;">✦</span>`;

    return `
      <article class="product-card">
        <div class="product-visual">
          ${visualContent}
        </div>
        <div class="product-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <div class="product-meta">
          <span class="price-tag">${item.priceLabel}</span>
          <button type="button" class="select-item-btn" data-quote="${item.quoteOption}">
            Pedir este
          </button>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".select-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const select = document.getElementById("serviceType");
      select.value = btn.dataset.quote;
      document.getElementById("cotizador").scrollIntoView({ behavior: "smooth" });
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalog(btn.dataset.filter);
  });
});

// Simulador interactivo
const lanternStage = document.getElementById("lanternStage");
const lanternPreviewText = document.getElementById("lanternPreviewText");
const lanternStatusText = document.getElementById("lanternStatusText");
const customLabelInput = document.getElementById("customLabelInput");

let currentFinish = "natural";
let currentLed = "warm";

function updateSimulator() {
  lanternStage.className = `lantern-card finish-${currentFinish} led-${currentLed}`;
  const cleanText = (customLabelInput.value || "FELIZ NAVIDAD").toUpperCase();
  lanternPreviewText.textContent = cleanText;

  const ledLabel = {
    warm: "Luz LED cálida encendida",
    pulse: "Modo destello suave activo",
    off: "Luz LED apagada"
  }[currentLed];

  lanternStatusText.textContent = `${ledLabel} • MDF 3 mm`;
}

document.querySelectorAll("#finishControls .pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#finishControls .pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentFinish = pill.dataset.finish;
    updateSimulator();
  });
});

document.querySelectorAll("#ledControls .pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#ledControls .pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentLed = pill.dataset.led;
    updateSimulator();
  });
});

customLabelInput.addEventListener("input", updateSimulator);

// Cotizador WhatsApp
const quoteForm = document.getElementById("quoteForm");
const quoteFeedback = document.getElementById("quoteFeedback");

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const service = document.getElementById("serviceType").value;
  const qty = document.getElementById("itemQty").value;
  const notes = document.getElementById("orderNotes").value.trim();

  const message = [
    `Hola VicLáser! Soy ${name}.`,
    `Me gustaría consultar por: ${service}`,
    `Cantidad estimada: ${qty}`,
    notes ? `Detalles: ${notes}` : ""
  ].filter(Boolean).join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  quoteFeedback.textContent = "Mensaje armado. Abriendo WhatsApp...";
  window.open(url, "_blank", "noopener,noreferrer");
});

renderCatalog();
updateSimulator();