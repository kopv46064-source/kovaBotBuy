const OWNER_WA = "6281326005621";

// Daftar paket — ubah harga atau tambah paket di sini
const PACKAGES = [
  {
    id: "7d",
    name: "Sewa Jadibot — 7 Hari",
    desc: "Fitur lengkap • Login pairing 8 digit",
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
const numberFeedbackEl = document.getElementById("number-feedback");
const orderNoteEl = document.getElementById("order-note");

const summaryPkgEl = document.getElementById("summary-pkg");
const summaryQtyEl = document.getElementById("summary-qty");
const summaryNumEl = document.getElementById("summary-num");
const summaryTotalEl = document.getElementById("summary-total");
const messagePreviewEl = document.getElementById("message-preview");
const orderBtn = document.getElementById("order-btn");
const btnTextEl = document.getElementById("btn-text");

function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

// Rapikan nomor (08xxx -> 628xxx), mendukung pemisah koma jika lebih dari 1 nomor
function parseBotNumbers(raw) {
  const parts = String(raw || "")
    .split(/[,;\n]+/)
    .map((item) => {
      let digits = item.replace(/[^0-9]/g, "");
      if (digits.startsWith("08")) {
        digits = "62" + digits.slice(1);
      }
      return digits;
    })
    .filter(Boolean);

  return parts;
}

function getValidationState() {
  const raw = targetNumberEl.value.trim();
  const numbers = parseBotNumbers(raw);

  if (!raw || numbers.length === 0) {
    return {
      valid: false,
      reason: "empty",
      message: "Wajib diisi: masukkan nomor WA yang mau dijadikan bot.",
      formatted: ""
    };
  }

  const hasInvalidLength = numbers.some((n) => n.length < 10 || n.length > 15);
  if (hasInvalidLength) {
    return {
      valid: false,
      reason: "invalid",
      message: "Nomor tidak valid. Pastikan panjang nomor 10–15 digit (contoh: 6281234567890).",
      formatted: numbers.join(", ")
    };
  }

  return {
    valid: true,
    reason: "ok",
    message: `Nomor siap diproses: ${numbers.join(", ")}`,
    formatted: numbers.join(", ")
  };
}

function buildMessage(formattedNumbers) {
  const total = selectedPkg.price * quantity;
  const note = orderNoteEl.value.trim();
  const botNumberText = formattedNumbers || "(wajib isi nomor bot dulu)";

  const lines = [
    "Halo Kova, saya mau order Sewa Bot WA:",
    "",
    `• Paket : ${selectedPkg.name}`,
    `• Jumlah : ${quantity} slot`,
    `• Nomor Jadi Bot : ${botNumberText}`,
    `• Total Harga : ${formatRupiah(total)}`
  ];

  if (note) {
    lines.push(`• Catatan : ${note}`);
  }

  lines.push("", "Mohon info pembayaran & proses pairing-nya ya, terima kasih.");
  return lines.join("\n");
}

function updateUI(showErrorExplicit = false) {
  const total = selectedPkg.price * quantity;
  const status = getValidationState();

  qtyValueEl.textContent = quantity;
  summaryPkgEl.textContent = selectedPkg.name;
  summaryQtyEl.textContent = `${quantity} slot`;
  summaryTotalEl.textContent = formatRupiah(total);

  if (status.formatted) {
    summaryNumEl.textContent = status.formatted;
    summaryNumEl.classList.remove("text-muted");
  } else {
    summaryNumEl.textContent = "Belum diisi";
    summaryNumEl.classList.add("text-muted");
  }

  messagePreviewEl.textContent = buildMessage(status.formatted);

  if (status.valid) {
    targetNumberEl.classList.remove("input-error");
    numberFeedbackEl.textContent = status.message;
    numberFeedbackEl.className = "field-hint is-valid";
    orderBtn.classList.remove("is-locked");
    btnTextEl.textContent = "Kirim Order ke WhatsApp";
  } else {
    orderBtn.classList.add("is-locked");
    btnTextEl.textContent = "Isi Nomor Bot Dulu";

    if (showErrorExplicit || targetNumberEl.value.trim().length > 0) {
      targetNumberEl.classList.add("input-error");
      numberFeedbackEl.textContent = status.message;
      numberFeedbackEl.className = "field-hint is-error";
    } else {
      targetNumberEl.classList.remove("input-error");
      numberFeedbackEl.textContent =
        "Format otomatis dirapikan ke awalan 62. Jika order lebih dari 1, pisahkan dengan koma.";
      numberFeedbackEl.className = "field-hint";
    }
  }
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
      updateUI(false);
    });

    packageListEl.appendChild(btn);
  });
}

qtyMinusBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity -= 1;
    updateUI(false);
  }
});

qtyPlusBtn.addEventListener("click", () => {
  if (quantity < 20) {
    quantity += 1;
    updateUI(false);
  }
});

targetNumberEl.addEventListener("input", () => updateUI(false));
orderNoteEl.addEventListener("input", () => updateUI(false));

orderBtn.addEventListener("click", () => {
  const status = getValidationState();

  if (!status.valid) {
    updateUI(true);
    targetNumberEl.focus();
    targetNumberEl.classList.remove("shake");
    void targetNumberEl.offsetWidth; // trigger ulang animasi shake
    targetNumberEl.classList.add("shake");
    return;
  }

  const text = encodeURIComponent(buildMessage(status.formatted));
  window.open(`https://wa.me/${OWNER_WA}?text=${text}`, "_blank", "noopener,noreferrer");
});

renderPackages();
updateUI(false);
