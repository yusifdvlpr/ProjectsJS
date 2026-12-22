const USD_TO_AZN = 1.7;
const DRAFT_KEY = "draft";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const parts = [
  {
    name: "AMD Ryzen 7500F",
    category: "CPU",
    specs: "6 nüvə / 12 axın, 5.0 GHz Boost",
    watt: 65,
    priceUSD: 165,
  },
  {
    name: "Intel Core i5-14600K",
    category: "CPU",
    specs: "14 nüvə / 20 axın, 5.3 GHz Boost",
    watt: 125,
    priceUSD: 295,
  },
  {
    name: "AMD Ryzen 7 7800X3D",
    category: "CPU",
    specs: "8 nüvə / 16 axın, 96MB 3D V-Cache",
    watt: 120,
    priceUSD: 390,
  },
  {
    name: "NVIDIA RTX 5060 Ti 8GB",
    category: "GPU",
    specs: "8GB GDDR7, DLSS 4, Ray Tracing",
    watt: 180,
    priceUSD: 420,
  },
  {
    name: "AMD Radeon RX 7800 XT",
    category: "GPU",
    specs: "16GB GDDR6, 256-bit, 1440p Gaming",
    watt: 263,
    priceUSD: 490,
  },
  {
    name: "NVIDIA RTX 5070 12GB",
    category: "GPU",
    specs: "12GB GDDR7, DLSS 4, Render & AI",
    watt: 250,
    priceUSD: 580,
  },
  {
    name: "Corsair Vengeance 16GB DDR5",
    category: "RAM",
    specs: "2x8GB Dual-Channel, 5600 MHz, CL36",
    watt: 10,
    priceUSD: 65,
  },
  {
    name: "G.Skill Trident Z5 32GB DDR5",
    category: "RAM",
    specs: "2x16GB Dual-Channel, 6000 MHz, CL30",
    watt: 12,
    priceUSD: 115,
  },
  {
    name: "Kingston Fury Beast 64GB DDR5",
    category: "RAM",
    specs: "2x32GB Dual-Channel, 6000 MHz, CL36",
    watt: 15,
    priceUSD: 210,
  },
];

// DOM elementləri
const grid = document.querySelector("#cat-grid");
const catButtons = document.querySelectorAll(".cat-btn button");
const valButtons = document.querySelectorAll(".val-buttons button");
const catLive = document.querySelector(".cat-live");

const fullName = document.querySelector("#full-name");
const email = document.querySelector("#email");
const systemName = document.querySelector("#system-name");
const purpose = document.querySelector("#purpose");
const budget = document.querySelector("#budget");
const receiptFile = document.querySelector("#receipt-file");

const previewPcName = document.querySelector(".preview.pc-name");
const previewName = document.querySelector(".preview.name");
const previewPurpose = document.querySelector(".preview.purpose");
const previewBudget = document.querySelector(".preview.budget");
const previewFile = document.querySelector(".preview.file");

const guranteeBtn = document.querySelector(".gurantee");
const guaranteeBox = document.querySelector("#guarantee-box");
const orderForm = document.querySelector("#order-form");
const successMsg = document.querySelector("#success-message");

let cariKateqoriya = "Hamısı";
let cariValyuta = "$";

// 1. KATALOQ VƏ VALYUTA
function renderCatalog() {
  const suzulmus =
    cariKateqoriya === "Hamısı"
      ? parts
      : parts.filter((item) => item.category === cariKateqoriya);

  catLive.textContent = `${suzulmus.length} detal göstərilir`;

  grid.innerHTML = suzulmus
    .map((item) => {
      const qiymet =
        cariValyuta === "₼"
          ? `${Math.round(item.priceUSD * USD_TO_AZN)} ₼`
          : `${item.priceUSD} $`;

      return `
        <article class="part-card">
          <span class="badge">${item.category}</span>
          <h3>${item.name}</h3>
          <p class="specs">${item.specs}</p>
          <div class="card-footer">
            <span class="watt">Güc: ${item.watt}W</span>
            <span class="price">${qiymet}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateBudgetPreview() {
  const raw = budget.value.trim();
  const num = Number(raw);

  if (!raw || Number.isNaN(num) || num <= 0) {
    previewBudget.textContent = "0 $";
    return;
  }

  previewBudget.textContent =
    cariValyuta === "₼"
      ? `${num} $ (≈ ${Math.round(num * USD_TO_AZN)} ₼)`
      : `${num} $`;
}

function resetPreview() {
  previewPcName.textContent = "Adsız konfiqurasiya";
  previewName.textContent = "Daxil edilməyib";
  previewPurpose.textContent = "Seçilməyib";
  previewBudget.textContent = "0 $";
  previewFile.textContent = "Yüklənməyib";
}

renderCatalog();

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    catButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    cariKateqoriya = btn.textContent.trim();
    renderCatalog();
  });
});

valButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    valButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    cariValyuta = btn.textContent.trim();
    renderCatalog();
    updateBudgetPreview();
  });
});

// 2. XƏTA İDARƏETMƏSİ
function showError(input, errorId, message) {
  input.classList.add("input-error");
  document.querySelector(`#${errorId}`).textContent = message;
}

function clearFieldError(input, errorId) {
  input.classList.remove("input-error");
  document.querySelector(`#${errorId}`).textContent = "";
  successMsg.classList.remove("show");
}

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));
  document
    .querySelectorAll(".input-error")
    .forEach((el) => el.classList.remove("input-error"));
  successMsg.classList.remove("show");
}

// 3. QARALAMA (LOCALSTORAGE)
function saveDraft() {
  const draftData = {
    fullName: fullName.value,
    email: email.value,
    systemName: systemName.value,
    purpose: purpose.value,
    budget: budget.value,
    receiptFile: receiptFile.files[0] ? receiptFile.files[0].name : "",
  };

  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draftData));
  } catch {
    // localStorage dolu və ya bloklanıbsa səhifə sınmasın
  }
}

function loadDraft() {
  try {
    const saxlanmis = localStorage.getItem(DRAFT_KEY);
    if (!saxlanmis) return;

    const data = JSON.parse(saxlanmis);

    fullName.value = data.fullName || "";
    email.value = data.email || "";
    systemName.value = data.systemName || "";
    purpose.value = data.purpose || "";
    budget.value = data.budget || "";

    previewName.textContent = fullName.value.trim() || "Daxil edilməyib";
    previewPcName.textContent = systemName.value.trim() || "Adsız konfiqurasiya";
    previewPurpose.textContent = purpose.value || "Seçilməyib";
    updateBudgetPreview();
    previewFile.textContent = data.receiptFile
      ? `${data.receiptFile} (yenidən seçin)`
      : "Yüklənməyib";
  } catch {
    localStorage.removeItem(DRAFT_KEY);
  }
}

fullName.addEventListener("input", () => {
  previewName.textContent = fullName.value.trim() || "Daxil edilməyib";
  clearFieldError(fullName, "error-name");
  saveDraft();
});

email.addEventListener("input", () => {
  clearFieldError(email, "error-email");
  saveDraft();
});

systemName.addEventListener("input", () => {
  previewPcName.textContent = systemName.value.trim() || "Adsız konfiqurasiya";
  clearFieldError(systemName, "error-system");
  saveDraft();
});

purpose.addEventListener("change", () => {
  previewPurpose.textContent = purpose.value || "Seçilməyib";
  clearFieldError(purpose, "error-purpose");
  saveDraft();
});

budget.addEventListener("input", () => {
  updateBudgetPreview();
  clearFieldError(budget, "error-budget");
  saveDraft();
});

receiptFile.addEventListener("change", () => {
  previewFile.textContent = receiptFile.files[0]
    ? receiptFile.files[0].name
    : "Yüklənməyib";
  clearFieldError(receiptFile, "error-file");
  saveDraft();
});

loadDraft();

// 4. ZƏMANƏT PƏNCƏRƏSİ
guranteeBtn.addEventListener("click", () => {
  guaranteeBox.classList.toggle("show");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && guaranteeBox.classList.contains("show")) {
    guaranteeBox.classList.remove("show");
  }
});

// 5. FORMA YOXLANIŞI VƏ GÖNDƏRİLMƏSİ
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  let isValid = true;
  const budgetVal = budget.value.trim();
  const budgetNum = Number(budgetVal);

  if (fullName.value.trim().length < 3) {
    showError(fullName, "error-name", "Ad və soyad minimum 3 simvol olmalıdır.");
    isValid = false;
  }

  if (!EMAIL_REGEX.test(email.value.trim())) {
    showError(email, "error-email", "Düzgün e-poçt ünvanı daxil edin.");
    isValid = false;
  }

  if (systemName.value.trim() === "") {
    showError(systemName, "error-system", "Sistemə bir ad verin.");
    isValid = false;
  }

  if (purpose.value === "") {
    showError(purpose, "error-purpose", "İstifadə məqsədini seçin.");
    isValid = false;
  }

  if (!budgetVal || Number.isNaN(budgetNum) || budgetNum < 800) {
    showError(budget, "error-budget", "Minimum büdcə 800 USD olmalıdır.");
    isValid = false;
  }

  if (receiptFile.files.length === 0) {
    showError(receiptFile, "error-file", "İstək siyahısı və ya qəbz yükləyin.");
    isValid = false;
  }

  if (!isValid) return;

  const submittedOrder = {
    fullName: fullName.value.trim(),
    email: email.value.trim(),
    systemName: systemName.value.trim(),
    purpose: purpose.value,
    budgetUSD: budgetNum,
    receiptFileName: receiptFile.files[0].name,
    submittedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem("lastOrder", JSON.stringify(submittedOrder));
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // localStorage əlçatmaz olsa belə uğur mesajı görünsün
  }

  successMsg.classList.add("show");
  orderForm.reset();
  resetPreview();
});
