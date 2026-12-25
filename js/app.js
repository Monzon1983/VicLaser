const WHATSAPP_NUMBER = "5493517070421"; // Reemplazá por tu número con código de país (sin + ni espacios)

const quoteOptions = {
  cajita: "Compra personalizada: Cajita LED (8×8×8 cm - $6.500)",
  alquiler: "Alquiler de estructuras para eventos",
  personalizados: "Compra personalizada: souvenirs y piezas MDF a pedido",
  ambas: "Consulta por alquiler y compra personalizada"
};

const products = [
  {
    id: "caja-navidad-led",
    category: "navidad",
    badge: "Navidad LED",
    title: "Cajita Calada 8×8×8 cm + Luz LED",
    description: "Cortada en MDF de 3 mm con detalle Feliz Navidad e iluminación LED cálida lista para regalar.",
    priceLabel: "$6.500",
    quoteOption: quoteOptions.cajita,
    image: "assets/caja-navidad-led.jpeg"
  },
  {
    id: "carrusel-eventos",
    category: "alquiler",
    badge: "Alquiler Eventos",
    title: "Carrusel Giratorio Portacupcakes",
    description: "Alquilá esta estructura para candy bar, cumpleaños y celebraciones; consultá disponibilidad para tu fecha.",
    priceLabel: "Consultar alquiler",
    quoteOption: quoteOptions.alquiler,
    image: ""
  },
  {
    id: "pochoclera-candybar",
    category: "alquiler",
    badge: "Alquiler Eventos",
    title: "Carrito Pochoclero",
    description: "Alquiler del carrito para cumpleaños, fiestas y celebraciones. Consultá disponibilidad y condiciones.",
    priceLabel: "Consultar alquiler",
    quoteOption: quoteOptions.alquiler,
    image: ""
  },
  {
    id: "cotillon-personalizado",
    category: "personalizado",
    badge: "Personalizados",
    title: "Souvenirs y Piezas MDF a Pedido",
    description: "Cajas, aros, portarretratos, medallones y figuras caladas con nombres o diseños. Pedidos por unidad, packs o cantidad para fiestas.",
    priceLabel: "Por unidad / cantidad",
    quoteOption: quoteOptions.personalizados,
    image: ""
  },
  {
    id: "arbol-vida-calado",
    category: "personalizado",
    badge: "Personalizados",
    title: "Árbol de la Vida Calado",
    description: "Diseño circular calado en MDF de 3 mm con acabado de precisión. Ideal para decorar o regalar.",
    priceLabel: "A pedido",
    actionLabel: "Consultar medida y precio",
    quoteOption: quoteOptions.personalizados,
    image: "assets/arbol-vida.jpeg.jpeg"
  },
  {
    id: "primer-anito",
    category: "personalizado",
    badge: "Personalizados",
    title: "Portarretrato \"Mi Primer Añito\"",
    description: "Cuadro personalizado mes a mes con nombre, apliques en relieve y pintura a elección.",
    priceLabel: "A pedido",
    actionLabel: "Pedir personalizado",
    quoteOption: quoteOptions.personalizados,
    image: "assets/primer-anito.jpeg.jpeg"
  },
  {
    id: "candy-bar",
    category: "alquiler",
    badge: "Alquiler Eventos",
    title: "Carrito Candy Bar y Pochocleras",
    description: "Estructura en MDF para mesa dulce, cumpleaños y eventos, con cajitas porta-pochoclo.",
    priceLabel: "A pedido",
    actionLabel: "Consultar alquiler",
    quoteOption: quoteOptions.alquiler,
    image: "assets/candy-bar.jpeg.jpeg"
  },
  {
    id: "mandalas-navidad",
    category: "navidad",
    badge: "Navidad LED",
    title: "Piezas Caladas Navideñas (Copos y Mandalas)",
    description: "Laterales calados con diseño de copo de nieve y mandala listos para armar en cajitas LED.",
    priceLabel: "A pedido",
    actionLabel: "Consultar pack o unidad",
    quoteOption: quoteOptions.personalizados,
    image: "assets/mandalas-navidad.jpeg.jpeg"
  },
  {
    id: "nombres-mdf",
    category: "personalizado",
    badge: "Personalizados",
    title: "Nombres y Letras Personalizadas",
    description: "Grabado y corte de nombres a pedido en distintos estilos de tipografía sobre MDF de 3 mm.",
    priceLabel: "A pedido",
    actionLabel: "Cotizar mi nombre",
    quoteOption: quoteOptions.personalizados,
    image: "assets/nombres-mdf.jpeg.jpeg"
  },
  {
    id: "casita-munecas",
    category: "personalizado",
    badge: "Personalizados",
    title: "Casita de Muñecas con Luz LED",
    description: "Casita de 2 pisos en MDF de 3 mm con muebles interiores cortados a láser e iluminación LED cálida/fría.",
    priceLabel: "A pedido",
    actionLabel: "Consultar medida y precio",
    quoteOption: quoteOptions.personalizados,
    image: "assets/casita-munecas.jpeg",
    gallery: [
      "assets/casita-munecas.jpeg",
      "assets/casita-munecas2.jpeg",
      "assets/interior-casita.jpeg",
      "assets/interior-casita2.jpeg",
      "assets/interior-casita3.jpeg"
    ]
  },
  {
    id: "esferas-navidad",
    category: "navidad",
    badge: "Navidad LED",
    title: "Esferas Navideñas Caladas",
    description: "Adornos colgantes calados con distintos diseños y cinta dorada, listos para el árbol o regalar.",
    priceLabel: "A pedido",
    actionLabel: "Consultar pack o unidad",
    quoteOption: quoteOptions.personalizados,
    image: "assets/esferas-navidad.jpeg"
  },
  {
    id: "aro-navidad",
    category: "navidad",
    badge: "Navidad LED",
    title: "Aro Navideño \"Felices Fiestas\"",
    description: "Aro circular decorativo para puerta o pared con copos de nieve en relieve y dijes colgantes.",
    priceLabel: "A pedido",
    actionLabel: "Consultar disponibilidad",
    quoteOption: quoteOptions.personalizados,
    image: "assets/aro de navidad2.jpeg"
  },
  {
    id: "mas-adornos",
    category: "navidad",
    badge: "Navidad LED",
    title: "Set Cajitas y Casitas Caladas",
    description: "Piezas armadas en MDF con diseños de corazones, copos y mandalas. Ideales para velas LED o souvenirs.",
    priceLabel: "A pedido",
    actionLabel: "Pedir por unidad o cantidad",
    quoteOption: quoteOptions.personalizados,
    image: "assets/mas-adornos.jpeg",
    gallery: ["assets/mas-adornos.jpeg", "assets/mas-adornos2.jpeg"]
  },
  {
    id: "adorno-mama",
    category: "personalizado",
    badge: "Personalizados",
    title: "Placa Grabada \"L'amour d'une mère\"",
    description: "Adorno circular con base y grabado láser personalizado con frase e ilustración.",
    priceLabel: "A pedido",
    actionLabel: "Cotizar diseño personalizado",
    quoteOption: quoteOptions.personalizados,
    image: "assets/adorno-mama.jpeg",
    gallery: ["assets/adorno-mama.jpeg", "assets/adorno-mama2.jpeg"]
  },
  {
    id: "trabajos-realizados",
    category: "navidad",
    badge: "Navidad LED",
    title: "Combo Caja Corazón + Casita LED",
    description: "Combinación de caja calada con diseño de corazón y casita navideña con arbolito.",
    priceLabel: "A pedido",
    actionLabel: "Consultar precio",
    quoteOption: quoteOptions.personalizados,
    image: "assets/trabajos-realizados.jpeg"
  }
];

const catalogGrid = document.getElementById("catalogGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const htmlEscapes = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;"
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => htmlEscapes[character]);
}

function renderCatalog(filter = "all") {
  const filtered = filter === "all"
    ? products
    : products.filter((item) => item.category === filter);

  catalogGrid.innerHTML = filtered.map((item) => {
    const actionLabel = item.actionLabel || (item.quoteOption === quoteOptions.alquiler
      ? "Consultar alquiler"
      : "Consultar compra");
    const galleryMarkup = item.gallery
      ? `<div class="product-thumbnails" role="group" aria-label="Fotos de ${escapeHTML(item.title)}">
          ${item.gallery.map((image, index) => `
            <button type="button" class="product-thumbnail${index === 0 ? " active" : ""}" data-image="${escapeHTML(image)}" data-alt="${escapeHTML(`${item.title} - foto ${index + 1}`)}" aria-label="Ver foto ${index + 1}" aria-pressed="${index === 0}">
              <img src="${escapeHTML(image)}" alt="" loading="lazy" />
            </button>
          `).join("")}
        </div>`
      : "";
    const visualContent = item.image
      ? `<span class="visual-badge">${escapeHTML(item.badge)}</span><img class="product-main-image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy" />${galleryMarkup}`
      : `<span class="visual-badge">${escapeHTML(item.badge)}</span><span class="visual-placeholder" aria-hidden="true">✦</span>`;

    return `
      <article class="product-card">
        <div class="product-visual">
          ${visualContent}
        </div>
        <div class="product-body">
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
        </div>
        <div class="product-meta">
          <span class="price-tag">${escapeHTML(item.priceLabel)}</span>
          <button type="button" class="select-item-btn" data-quote="${escapeHTML(item.quoteOption)}" data-product="${escapeHTML(item.title)}">${escapeHTML(actionLabel)}</button>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".select-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const select = document.getElementById("serviceType");
      select.value = btn.dataset.quote;
      const orderNotes = document.getElementById("orderNotes");
      const existingNotes = orderNotes.value
        .split("\n")
        .filter((line) => !line.startsWith("Producto del catálogo:"));
      orderNotes.value = [`Producto del catálogo: ${btn.dataset.product}`, ...existingNotes].filter(Boolean).join("\n");
      updateOrderSummary();
      document.getElementById("cotizador").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".product-thumbnail").forEach((btn) => {
    btn.addEventListener("click", () => {
      const visual = btn.closest(".product-visual");
      const mainImage = visual.querySelector(".product-main-image");
      mainImage.src = btn.dataset.image;
      mainImage.alt = btn.dataset.alt;
      visual.querySelectorAll(".product-thumbnail").forEach((thumbnail) => {
        const isSelected = thumbnail === btn;
        thumbnail.classList.toggle("active", isSelected);
        thumbnail.setAttribute("aria-pressed", String(isSelected));
      });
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
const lanternDimensionsText = document.getElementById("lanternDimensionsText");
const previewSummary = document.getElementById("previewSummary");
const customLabelInput = document.getElementById("customLabelInput");
const modelSelect = document.getElementById("modelSelect");
const motifControls = document.getElementById("motifControls");
const motifSelect = document.getElementById("motifSelect");
const ornamentMotif = document.getElementById("ornamentMotif");
const quoteSubmitButton = document.getElementById("quoteSubmitButton");
const serviceType = document.getElementById("serviceType");
const orderContext = document.getElementById("orderContext");
const itemQty = document.getElementById("itemQty");
const orderSummary = document.getElementById("orderSummary");
const dimensionInputs = {
  width: document.getElementById("pieceWidth"),
  height: document.getElementById("pieceHeight"),
  depth: document.getElementById("pieceDepth")
};
const defaultPreviewText = "FELIZ NAVIDAD";
const modelLabels = {
  caja: "Caja",
  aro: "Aro con luz atrás",
  portarretrato: "Portarretrato",
  medallon: "Moneda / Medallón calado",
  "figura-arbol": "Figura calada: Árbol",
  "figura-estrella": "Figura calada: Estrella",
  "figura-corazon": "Figura calada: Corazón"
};
const motifLabels = {
  paisaje: "Paisaje con estrellas",
  arbol: "Árbol decorado",
  festiva: "Escena festiva",
  mandala: "Mandala floral",
  corazon: "Corazón ornamental"
};
const motifArtwork = {
  paisaje: `<svg viewBox="0 0 100 100" focusable="false">
    <path class="motif-wood" d="M14 69 30 49l10 12 13-21 32 29v9H14z"/>
    <path class="motif-lines" d="M17 76h66M24 68l6-8 5 6m14 4 4-6 5 4"/>
    <path class="motif-wood" d="m27 48 7-14 7 14zm35 3 6-12 6 12z"/>
    <path class="motif-lines" d="M33 48v8m-3-4h6m32-1v7m-3-4h6"/>
    <circle class="motif-hole" cx="70" cy="27" r="7"/>
    <path class="motif-lines" d="m28 24 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5zM48 18l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
  </svg>`,
  arbol: `<svg viewBox="0 0 100 100" focusable="false">
    <path class="motif-wood" d="m50 12 7 11 11-2-5 10 9 8-12 2 4 12-14-6-14 6 4-12-12-2 9-8-5-10 11 2z"/>
    <path class="motif-wood" d="m50 28 29 28H21zm0 18 36 29H14z"/>
    <path class="motif-wood" d="M44 74h12v15H44z"/>
    <circle class="motif-hole" cx="42" cy="48" r="3.5"/>
    <circle class="motif-hole" cx="58" cy="58" r="3.5"/>
    <circle class="motif-hole" cx="37" cy="69" r="3.5"/>
    <circle class="motif-hole" cx="64" cy="72" r="3.5"/>
    <path class="motif-lines" d="M28 84h44"/>
  </svg>`,
  festiva: `<svg viewBox="0 0 100 100" focusable="false">
    <path class="motif-lines" d="M18 72q13-8 26 0t26 0q7-4 13-2M18 81q13-8 26 0t26 0q7-4 13-2"/>
    <path class="motif-wood" d="M24 69V51h18v18zm20 0V40h17v29zm19 0V54h14v15z"/>
    <path class="motif-lines" d="M29 56h5v6h-5zm9 0h-5v6h5zm11-10h5v6h-5zm8 0h-5v6h5zm10 12h4v5h-4z"/>
    <path class="motif-wood" d="m49 27 3-8 3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5z"/>
    <path class="motif-lines" d="m25 31 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5zM76 37l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
    <circle class="motif-hole" cx="53" cy="58" r="3"/>
  </svg>`,
  mandala: `<svg viewBox="0 0 100 100" focusable="false">
    <circle class="motif-lines" cx="50" cy="50" r="29"/>
    <circle class="motif-lines" cx="50" cy="50" r="18"/>
    <g class="motif-lines">
      <path d="M50 21v58M21 50h58M29.5 29.5l41 41m0-41-41 41"/>
      <path d="M50 31c7 7 7 13 0 19-7-6-7-12 0-19zm19 19c-7 7-13 7-19 0 6-7 12-7 19 0zm-19 19c-7-7-7-13 0-19 7 6 7 12 0 19zM31 50c7-7 13-7 19 0-6 7-12 7-19 0z"/>
    </g>
    <circle class="motif-hole" cx="50" cy="50" r="5"/>
    <circle class="motif-hole" cx="50" cy="15" r="2.5"/><circle class="motif-hole" cx="85" cy="50" r="2.5"/>
    <circle class="motif-hole" cx="50" cy="85" r="2.5"/><circle class="motif-hole" cx="15" cy="50" r="2.5"/>
  </svg>`,
  corazon: `<svg viewBox="0 0 100 100" focusable="false">
    <path class="motif-lines" d="M50 78 21 51C8 37 19 20 34 24c8 2 12 8 16 14 4-6 8-12 16-14 15-4 26 13 13 27z"/>
    <path class="motif-lines" d="M27 67q-5-10-12-12m58 12q5-10 12-12M32 73q-4 7-10 10m46-10q4 7 10 10"/>
    <path class="motif-wood" d="m50 32 2.5 6 6.5 2.5-6.5 2.5-2.5 6-2.5-6-6.5-2.5 6.5-2.5z"/>
    <circle class="motif-hole" cx="31" cy="44" r="3"/><circle class="motif-hole" cx="69" cy="44" r="3"/>
    <path class="motif-lines" d="M30 82q20 10 40 0"/>
  </svg>`
};
const motifModels = new Set(["medallon", "figura-arbol", "figura-estrella", "figura-corazon"]);
const dimensionLimits = {
  width: { min: 6, max: 40 },
  height: { min: 6, max: 40 },
  depth: { min: 1, max: 25 }
};
const finishLabels = {
  natural: "MDF natural",
  blanco: "Blanco mate",
  negro: "Madera negra",
  dorado: "Detalle dorado"
};
const textStyleLabels = {
  grabado: "Grabado",
  "calado-sin-luz": "Calado sin luz LED",
  "calado-con-luz": "Calado con luz LED"
};

let currentModel = modelSelect.value;
let currentMotif = motifSelect.value;
let currentFinish = "natural";
let currentTextStyle = "grabado";
let currentDimensions = { width: 8, height: 8, depth: 8 };

function getPreviewText() {
  return (customLabelInput.value.trim() || defaultPreviewText).toUpperCase();
}

function getOrderMode(service = serviceType.value) {
  if (service === quoteOptions.alquiler) return "Alquiler";
  if (service === quoteOptions.ambas) return "Alquiler y compra personalizada";
  return "Compra personalizada";
}

function updateOrderSummary() {
  const quantity = itemQty.value || "1";
  orderSummary.textContent = `Modalidad: ${getOrderMode()} • ${orderContext.value} • Cantidad estimada: ${quantity}`;
  if (getOrderMode() === "Alquiler") {
    quoteSubmitButton.textContent = "Enviar consulta de alquiler por WhatsApp";
  } else if (getOrderMode() === "Alquiler y compra personalizada") {
    quoteSubmitButton.textContent = "Enviar consulta por ambas modalidades";
  } else {
    quoteSubmitButton.textContent = "Enviar compra personalizada por WhatsApp";
  }
}

function getDimensionValue(input, key) {
  const rawValue = input.value.trim();
  const parsedValue = Number(rawValue);
  const limits = dimensionLimits[key];

  if (!rawValue || !Number.isFinite(parsedValue)) {
    return currentDimensions[key];
  }

  return Math.min(limits.max, Math.max(limits.min, Math.round(parsedValue * 100) / 100));
}

function formatDimension(value) {
  return new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 }).format(value);
}

function getDimensionsLabel() {
  return `${formatDimension(currentDimensions.width)} × ${formatDimension(currentDimensions.height)} × ${formatDimension(currentDimensions.depth)}`;
}

function normalizeDimension(input, key) {
  const rawValue = input.value.trim();
  const parsedValue = rawValue ? Number(rawValue) : currentDimensions[key];
  const limits = dimensionLimits[key];
  const value = Number.isFinite(parsedValue)
    ? Math.min(limits.max, Math.max(limits.min, Math.round(parsedValue * 100) / 100))
    : currentDimensions[key];

  currentDimensions[key] = value;
  input.value = String(value);
}

function updateSimulator() {
  currentModel = modelSelect.value;
  currentMotif = motifSelect.value;
  const hasMotif = motifModels.has(currentModel);
  motifControls.hidden = !hasMotif;
  currentDimensions = {
    width: getDimensionValue(dimensionInputs.width, "width"),
    height: getDimensionValue(dimensionInputs.height, "height"),
    depth: getDimensionValue(dimensionInputs.depth, "depth")
  };

  const longestSide = Math.max(currentDimensions.width, currentDimensions.height);
  const maxVisualSide = 250;
  const visualLongSide = Math.min(maxVisualSide, Math.max(174, longestSide * 29));
  const aspectRatio = Math.min(1.8, Math.max(0.55, currentDimensions.width / currentDimensions.height));
  const visualWidth = currentModel === "medallon" || currentModel === "figura-estrella" || currentModel === "figura-corazon"
    ? visualLongSide
    : aspectRatio >= 1 ? visualLongSide : visualLongSide * aspectRatio;
  const visualHeight = currentModel === "medallon" || currentModel === "figura-estrella" || currentModel === "figura-corazon"
    ? visualLongSide
    : aspectRatio >= 1 ? visualLongSide / aspectRatio : visualLongSide;
  const contentSize = Math.min(visualWidth, visualHeight);

  const motifClass = hasMotif ? ` motif-${currentMotif}` : "";
  lanternStage.className = `lantern-card model-${currentModel}${motifClass} finish-${currentFinish} style-${currentTextStyle}`;
  lanternStage.style.setProperty("--preview-width", `${Math.round(visualWidth)}px`);
  lanternStage.style.setProperty("--preview-height", `${Math.round(visualHeight)}px`);
  lanternStage.style.setProperty("--depth-visual", `${Math.min(14, Math.max(2, currentDimensions.depth * 0.3))}px`);
  lanternStage.style.setProperty("--preview-text-size", `${Math.min(18, Math.max(12, contentSize * 0.075))}px`);
  lanternStage.style.setProperty("--preview-label-size", `${Math.min(11.5, Math.max(9, contentSize * 0.05))}px`);
  lanternStage.style.setProperty("--preview-meta-size", `${Math.min(12, Math.max(9, contentSize * 0.052))}px`);

  const previewText = getPreviewText();
  const dimensionsLabel = getDimensionsLabel();
  const modelLabel = modelLabels[currentModel];
  const motifSummary = hasMotif ? ` • ${motifLabels[currentMotif]}` : "";
  const finishLabel = finishLabels[currentFinish];
  const textStyleLabel = textStyleLabels[currentTextStyle];

  lanternPreviewText.textContent = previewText;
  ornamentMotif.innerHTML = hasMotif ? motifArtwork[currentMotif] : "";
  lanternDimensionsText.textContent = `${dimensionsLabel} cm • MDF 3 mm`;
  lanternStatusText.textContent = `${modelLabel} • ${finishLabel} • ${textStyleLabel}`;
  previewSummary.textContent = `${modelLabel}${motifSummary} • ${dimensionsLabel} cm • ${finishLabel} • “${previewText}” • ${textStyleLabel}`;
  updateOrderSummary();
}

modelSelect.addEventListener("change", updateSimulator);
motifSelect.addEventListener("change", updateSimulator);
serviceType.addEventListener("change", updateOrderSummary);
orderContext.addEventListener("change", updateOrderSummary);
itemQty.addEventListener("input", updateOrderSummary);

Object.entries(dimensionInputs).forEach(([key, input]) => {
  input.addEventListener("input", updateSimulator);
  input.addEventListener("change", () => {
    normalizeDimension(input, key);
    updateSimulator();
  });
});

document.querySelectorAll("#finishControls .pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#finishControls .pill").forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-pressed", "false");
    });
    pill.classList.add("active");
    pill.setAttribute("aria-pressed", "true");
    currentFinish = pill.dataset.finish;
    updateSimulator();
  });
});

document.querySelectorAll("#textStyleControls .pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#textStyleControls .pill").forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-pressed", "false");
    });
    pill.classList.add("active");
    pill.setAttribute("aria-pressed", "true");
    currentTextStyle = pill.dataset.textStyle;
    updateSimulator();
  });
});

customLabelInput.addEventListener("input", updateSimulator);

// Cotizador WhatsApp
const quoteForm = document.getElementById("quoteForm");
const quoteFeedback = document.getElementById("quoteFeedback");

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  Object.entries(dimensionInputs).forEach(([key, input]) => normalizeDimension(input, key));
  updateSimulator();
  const name = document.getElementById("clientName").value.trim();
  const service = serviceType.value;
  const qty = itemQty.value || "1";
  const notes = document.getElementById("orderNotes").value.trim();
  const dimensionsLabel = getDimensionsLabel();
  const hasMotif = motifModels.has(currentModel);
  const includesPurchaseDetails = getOrderMode(service) !== "Alquiler";

  const message = [
    `Hola VicLáser! Soy ${name}.`,
    `Modalidad: ${getOrderMode(service)}`,
    `Tipo de pedido: ${service}`,
    `Contexto: ${orderContext.value}`,
    `Cantidad estimada: ${qty}`,
    includesPurchaseDetails ? `Pieza: ${modelLabels[currentModel]}` : "",
    includesPurchaseDetails && hasMotif ? `Diseño calado: ${motifLabels[currentMotif]}` : "",
    includesPurchaseDetails ? `Medidas: ${dimensionsLabel} cm` : "",
    includesPurchaseDetails ? `Acabado de madera: ${finishLabels[currentFinish]}` : "",
    includesPurchaseDetails ? `Texto: ${getPreviewText()}` : "",
    includesPurchaseDetails ? `Terminación: ${textStyleLabels[currentTextStyle]}` : "",
    notes ? `Detalles: ${notes}` : ""
  ].filter(Boolean).join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  quoteFeedback.textContent = "Mensaje armado. Abriendo WhatsApp...";
  window.open(url, "_blank", "noopener,noreferrer");
});

renderCatalog();
updateSimulator();

const whatsappFloat = document.querySelector(".whatsapp-float");
const quoteSection = document.getElementById("cotizador");

if (whatsappFloat && quoteSection) {
  const updateFloatingWhatsappVisibility = () => {
    const sectionBounds = quoteSection.getBoundingClientRect();
    const sectionIsVisible = sectionBounds.bottom > 0 && sectionBounds.top < window.innerHeight;
    const buttonBounds = whatsappFloat.getBoundingClientRect();
    const overlapsMobileContent = window.matchMedia("(max-width: 560px)").matches
      && Array.from(document.querySelectorAll("main *")).some((element) => {
        const hasText = element.children.length === 0 && element.textContent.trim();
        const isInteractiveOrMedia = element.matches("a, button, input, select, textarea, img, video");
        if (!hasText && !isInteractiveOrMedia) return false;

        const contentBounds = element.getBoundingClientRect();
        return contentBounds.width > 0
          && contentBounds.height > 0
          && contentBounds.left < buttonBounds.right
          && contentBounds.right > buttonBounds.left
          && contentBounds.top < buttonBounds.bottom
          && contentBounds.bottom > buttonBounds.top;
      });

    whatsappFloat.classList.toggle("is-hidden", sectionIsVisible || overlapsMobileContent);
  };

  window.addEventListener("scroll", updateFloatingWhatsappVisibility, { passive: true });
  window.addEventListener("resize", updateFloatingWhatsappVisibility);
  updateFloatingWhatsappVisibility();
}