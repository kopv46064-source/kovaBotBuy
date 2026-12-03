const OWNER_WA = "6281326005621";

// Ubah atau tambah daftar paket di sini kapan saja
const PACKAGES = [
  {
    id: "7d",
    name: "Sewa Jadibot — 7 Hari",
    desc: "30 Command lengkap • Pairing 8 digit",
    price: 10000,
    tag: ""
  },
  {
    id: "15d",
    name: "Sewa Jadibot — 15 Hari",
    desc: "Hemat Rp2.000 • Prioritas slot panel",
    price: 18000,
    tag: "Populer"
  },
  {
    id: "30d",
    name: "Sewa Jadibot — 30 Hari",
    desc: "Full 1 bulan • Paling hemat",
    price: 30000,
    tag: "Best Value"
  }
];

let selectedPkg = PACKAGES[0];
let quantity = 1;

const packageListEl = document.getElementById("package-list");
const qtyValueEl = document.getElementById("qty-value");
const qtyMinusBtn = document.getElementById("qty-minus");
const qtyPlusBtn = document.getElementById("qty-plus");
const targetNumberEl = document.getElementById("target-number");
const orderNoteEl = document.getElementById("order-note");
const summaryItemEl = document.getElementById("summary-item");
const summaryTotalEl = document.getElementById("summary-total");
const messagePreviewEl = document.getElementById("message-preview");
const orderBtn = document.getElementById("order-btn");

function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

function buildMessage() {
  const total = selectedPkg.price * quantity;
  const targetNum = targetNumberEl.value.trim();
  const note = orderNoteEl.value.trim();

  const lines = [
    "Halo Kova, saya mau order:",
    "",
    `• Paket : ${selectedPkg.name}`,
    `• Jumlah : ${quantity} order`,
    `• Total Harga : ${formatRupiah(total)}`
  ];

  if (targetNum) {
    lines.push(`• Nomor Bot : ${targetNum}`);
  }
  if (note) {
    lines.push(`• Catatan : ${note}`);
  }

  lines.push("", "Mohon diproses ya, terima kasih.");
  return lines.join("\n");
}

function updateUI() {
  const total = selectedPkg.price * quantity;
  qtyValueEl.textContent = quantity;
  summaryItemEl.textContent = `${selectedPkg.name} × ${quantity}`;
  summaryTotalEl.textContent = formatRupiah(total);
  messagePreviewEl.textContent = buildMessage();
}

function renderPackages() {
  packageListEl.innerHTML = "";
  PACKAGES.forEach((pkg) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pkg-item" + (pkg.id === selectedPkg.id ? " active" : "");

    const tagHtml = pkg.tag ? `<span class="pkg-tag">${pkg.tag}</span>` : "";

    btn.innerHTML = `
      <div class="pkg-info">
        <h3>${pkg.name} ${tagHtml}</h3>
        <p>${pkg.desc}</p>
      </div>
      <div class="pkg-price">${formatRupiah(pkg.price)}</div>
    `;

    btn.addEventListener("click", () => {
      selectedPkg = pkg;
      renderPackages();
      updateUI();
    });

    packageListEl.appendChild(btn);
  });
}

qtyMinusBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity -= 1;
    updateUI();
  }
});

qtyPlusBtn.addEventListener("click", () => {
  if (quantity < 20) {
    quantity += 1;
    updateUI();
  }
});

targetNumberEl.addEventListener("input", updateUI);
orderNoteEl.addEventListener("input", updateUI);

orderBtn.addEventListener("click", () => {
  const text = encodeURIComponent(buildMessage());
  window.open(`https://wa.me/${OWNER_WA}?text=${text}`, "_blank", "noopener,noreferrer");
});

renderPackages();
updateUI();
