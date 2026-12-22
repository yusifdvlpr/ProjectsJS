const priceText = document.querySelector("#tuition-price");
const dollarbtn = document.querySelector("#btn-usd");
const Aznbtn = document.querySelector("#btn-azn");

dollarbtn.addEventListener("click", () => {
  priceText.textContent = "2000 USD";
  dollarbtn.classList.add("active");
  Aznbtn.classList.remove("active");
});

Aznbtn.addEventListener("click", () => {
  priceText.textContent = "3400 AZN";
  Aznbtn.classList.add("active");
  dollarbtn.classList.remove("active");
});

const adInput = document.querySelector("#fullname-input");
const countrySelect = document.querySelector("#country-select");
const previewName = document.querySelector("#preview-name");
const previewCountry = document.querySelector("#preview-country");

adInput.addEventListener("input", () => {
  if (adInput.value.trim() === "") {
    previewName.textContent = "Tələbənin adı";
  } else {
    previewName.textContent = adInput.value;
  }
});

countrySelect.addEventListener("change", () => {
  previewCountry.textContent = countrySelect.value;
});

const openDocsBtn = document.querySelector("#open-docs-btn");
const closeDocsBtn = document.querySelector("#close-docs-btn");
const docsBox = document.querySelector("#docs-box");

openDocsBtn.addEventListener("click", () => {
  docsBox.classList.toggle("open");
});

closeDocsBtn.addEventListener("click", () => {
  docsBox.classList.remove("open");
});

// 1. İxtisaslar bazası (Massiv içində obyektlər)
const programs = [
  {
    name: "Kompüter Elmləri",
    degree: "Bakalavr",
    lang: "İngilis dili",
    price: "2500 USD",
  },
  {
    name: "Fizioterapiya və Reabilitasiya",
    degree: "Bakalavr",
    lang: "İngilis dili",
    price: "3000 USD",
  },
  {
    name: "Müalicə işi",
    degree: "Bakalavr",
    lang: "İngilis dili",
    price: "4000 USD",
  },
  {
    name: "Biznesin İdarə Edilməsi",
    degree: "Magistr",
    lang: "Rus dili",
    price: "2200 USD",
  },
  {
    name: "Kibertəhlükəsizlik",
    degree: "Magistr",
    lang: "İngilis dili",
    price: "2800 USD",
  },
];

// 2. HTML elementlərini tuturuq
const programsList = document.querySelector("#programs-list");
const programCount = document.querySelector("#program-count");

// 3. Verilən siyahını ekrana çəkən funksiya
function renderPrograms(list) {
  programCount.textContent = `${list.length} ixtisas`;

  const cardsHTML = list.map((item) => {
    return `
      <div class="program-card">
        <div>
          <span class="program-tag">${item.degree}</span>
          <h3>${item.name}</h3>
          <p class="program-lang">${item.lang}</p>
        </div>
        <div class="program-price">${item.price}</div>
      </div>
    `;
  });

  programsList.innerHTML = cardsHTML.join("");
}

// 4. Səhifə açılan kimi bütün siyahını göstəririk
renderPrograms(programs);

const btnAll = document.querySelector("#btn-all");
const btnBachelor = document.querySelector("#btn-bachelor");
const btnMaster = document.querySelector("#btn-master");

btnMaster.addEventListener("click", () => {
  const masterPrograms = programs.filter((item) => item.degree === "Magistr");
  renderPrograms(masterPrograms);

  btnMaster.classList.add("active");
  btnBachelor.classList.remove("active");
  btnAll.classList.remove("active");
});

btnBachelor.addEventListener("click", () => {
  const bachelorprograms = programs.filter(
    (item) => item.degree === "Bakalavr",
  );
  renderPrograms(bachelorprograms);

  btnMaster.classList.remove("active");
  btnBachelor.classList.add("active");
  btnAll.classList.remove("active");
});

btnAll.addEventListener("click", () => {
  renderPrograms(programs);
  btnMaster.classList.remove("active");
  btnBachelor.classList.remove("active");
  btnAll.classList.add("active");
});

// 1. Formanı və giriş xanalarını tuturuq
const form = document.querySelector("#application-form");
const nameInput = document.querySelector("#applicant-name");
const emailInput = document.querySelector("#applicant-email");
const programSelect = document.querySelector("#applicant-program");
const passportInput = document.querySelector("#passport-file");

// 2. Xəta mətnlərini və uğur mesajını tuturuq
const errorName = document.querySelector("#error-name");
const errorEmail = document.querySelector("#error-email");
const errorProgram = document.querySelector("#error-program");
const errorFile = document.querySelector("#error-file");
const successMessage = document.querySelector("#success-message");

// 3. TƏK bir submit dinləyicisi içində bütün xanaları yoxlayırıq
form.addEventListener("submit", (event) => {
  event.preventDefault();

  let isValid = true;

  // 1) Ad və soyad yoxlaması
  if (nameInput.value.trim() === "") {
    errorName.textContent = "Ad və soyad daxil edin";
    nameInput.classList.add("input-error");
    isValid = false;
  } else {
    errorName.textContent = "";
    nameInput.classList.remove("input-error");
  }

  // 2) E-poçt yoxlaması
  if (!emailInput.value.includes("@")) {
    errorEmail.textContent = "Düzgün e-poçt ünvanını daxil edin";
    emailInput.classList.add("input-error");
    isValid = false;
  } else {
    errorEmail.textContent = "";
    emailInput.classList.remove("input-error");
  }

  // 3) İxtisas seçimi yoxlaması
  if (programSelect.value === "") {
    errorProgram.textContent = "Zəhmət olmasa proqram seçin";
    programSelect.classList.add("input-error");
    isValid = false;
  } else {
    errorProgram.textContent = "";
    programSelect.classList.remove("input-error");
  }

  // 4) Pasport faylı yoxlaması
  const file = passportInput.files[0];
  if (!file || file.size > 5 * 1024 * 1024) {
    errorFile.textContent = "Pasport faylını yükləyin (maks. 5 MB)";
    passportInput.classList.add("input-error");
    isValid = false;
  } else {
    errorFile.textContent = "";
    passportInput.classList.remove("input-error");
  }

  // Yekun qərar
  if (isValid) {
    successMessage.classList.add("show");
    localStorage.removeItem("studentDraft");
    form.reset();
    draftStatus.textContent = "Muraciet gonderildi";
  } else {
    successMessage.classList.remove("show");
  }
});

const draftStatus = document.querySelector("#draft-status");

// Məlumatları obyektə yığıb mətn kimi yaddaşa yazan funksiya
function saveDraft() {
  const draftData = {
    fullName: nameInput.value,
    email: emailInput.value,
    program: programSelect.value,
  };

  localStorage.setItem("studentDraft", JSON.stringify(draftData));
  draftStatus.textContent = "Qaralama yadda saxlanıldı";
}

// İstifadəçi xanaları dəyişən kimi saveDraft işə düşür
nameInput.addEventListener("input", saveDraft);
emailInput.addEventListener("input", saveDraft);
programSelect.addEventListener("change", saveDraft);

// Səhifə yüklənən kimi yaddaşı yoxlayırıq
const savedText = localStorage.getItem("studentDraft");

if (savedText) {
  const savedData = JSON.parse(savedText);

  nameInput.value = savedData.fullName;
  emailInput.value = savedData.email;
  programSelect.value = savedData.program;
  draftStatus.textContent = "Qaralama bərpa edildi";
}

// Funksiyanın əvvəlinə 'async' əlavə edirik
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // ... (Burada sənin yazdığın validasiya yoxlamaları durur) ...

  if (isValid) {
    // 1. İstifadəçi iki dəfə dalbadal basmasın deyə düyməni kilidləyirik
    submitBtn.disabled = true;
    submitBtn.textContent = "Göndərilir...";

    // 2. Göndəriləcək məlumat paketini hazırlayırıq
    const applicationData = {
      fullName: nameInput.value.trim(),
      email: emailInput.value.trim(),
      program: programSelect.value,
    };

    try {
      // 3. Məlumatı dostunun verəcəyi API ünvanına göndəririk
      const response = await fetch("https://api.universitet.az/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(applicationData),
      });

      // Server 200 OK əvəzinə xəta kodu (məs. 400 və ya 500) qaytararsa:
      if (!response.ok) {
        throw new Error("Server müraciəti qəbul etmədi");
      }

      // 4. Hər şey uğurludursa, yaşıl mesajı göstərir və yaddaşı təmizləyirik
      successMessage.classList.add("show");
      localStorage.removeItem("studentDraft");
      form.reset();
    } catch (error) {
      // İnternet kəsilərsə və ya server xətası olarsa bura işləyir
      alert(
        "Xəta baş verdi. İnternet bağlantısını yoxlayıb yenidən cəhd edin.",
      );
    } finally {
      // Uğurlu da olsa, xəta da çıxsa düyməni əvvəlki halına qaytarırıq
      submitBtn.disabled = false;
      submitBtn.textContent = "Müraciəti Göndər";
    }
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // ... (Burada sənin validasiya yoxlamaların durur) ...

  if (isValid) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Göndərilir...";

    // 1. Boş FormData zərfi yaradırıq
    const formData = new FormData();

    // 2. Mətn xanalarını və pasport faylını zərfin içinə əlavə edirik
    formData.append("fullName", nameInput.value.trim());
    formData.append("email", emailInput.value.trim());
    formData.append("program", programSelect.value);
    formData.append("passport", passportInput.files[0]);

    try {
      // 3. Zərfi serverə göndəririk (headers yazmırıq!)
      const response = await fetch("https://api.universitet.az/applications", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server müraciəti qəbul etmədi");
      }

      // 4. Uğurlu cavab gələndə ekranı və yaddaşı təmizləyirik
      successMessage.classList.add("show");
      localStorage.removeItem("studentDraft");
      form.reset();
      draftStatus.textContent = "Müraciət göndərildi";
    } catch (error) {
      alert("Xəta baş verdi. Yenidən cəhd edin.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Müraciəti Göndər";
    }
  }
});
