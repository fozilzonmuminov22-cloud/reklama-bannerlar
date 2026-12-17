const STORAGE_KEY_CURRENT = "thay_banner_current_v4";
const STORAGE_KEY_HISTORY = "thay_banner_history_v4";

const DEFAULT_STATE = {
    photoSrc: "rasm/reklama_Do'kon.webp",
    area: "___ kv.m",
    areaNote: "(Kelishiladi)",
    price: "Kelishilgan narxda",
    phone: "+998 (__) ___-__-__",
    telegram: "@________",
    landmark: "BYD Sergeli avtosaloni yonida",
    location: "THAY yo‘l yuzi, Yangi Sergeli ko‘prigi yaqinida",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=41.24393,69.2242522"
};

let currentState = loadCurrentState();
let historyList = loadHistoryState();
let pendingUploadedPhoto = null;

function loadCurrentState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CURRENT);
        return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
    } catch (e) {
        return { ...DEFAULT_STATE };
    }
}

function loadHistoryState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function persistAll() {
    try {
        localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(currentState));
        localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(historyList.slice(0, 30)));
    } catch (e) {
        // localStorage sig'imi to'lsa xato chiqarmaslik uchun
    }
}

function renderBanner() {
    const imgEl = document.getElementById("viewPhoto");
    if (imgEl) {
        imgEl.src = currentState.photoSrc || DEFAULT_STATE.photoSrc;
    }

    document.getElementById("viewArea").textContent = "Maydoni: " + currentState.area;
    document.getElementById("viewAreaNote").textContent = currentState.areaNote || "";
    document.getElementById("viewPrice").textContent = currentState.price;
    document.getElementById("viewLandmark").textContent = currentState.landmark;
    document.getElementById("viewLocation").textContent = currentState.location;

    const phoneLink = document.getElementById("viewPhoneLink");
    if (phoneLink) {
        phoneLink.textContent = "ALOQA: " + currentState.phone;
        let cleanPhone = String(currentState.phone || "").replace(/[^\d+]/g, "");
        if (cleanPhone && !cleanPhone.startsWith("+") && cleanPhone.length === 9) {
            cleanPhone = "+998" + cleanPhone;
        }
        phoneLink.href = cleanPhone ? "tel:" + cleanPhone : "#";
    }

    document.getElementById("viewTelegram").textContent = "Telegram: " + currentState.telegram;

    const mapLink = document.getElementById("viewMapLink");
    if (mapLink && currentState.mapUrl) {
        mapLink.href = currentState.mapUrl;
    }
}

function fillFormFromState() {
    pendingUploadedPhoto = null;
    document.getElementById("inputPhotoFile").value = "";
    document.getElementById("inputPhotoUrl").value = currentState.photoSrc || "";
    document.getElementById("inputArea").value = currentState.area || "";
    document.getElementById("inputAreaNote").value = currentState.areaNote || "";
    document.getElementById("inputPrice").value = currentState.price || "";
    document.getElementById("inputPhone").value = currentState.phone || "";
    document.getElementById("inputTelegram").value = currentState.telegram || "";
    document.getElementById("inputLandmark").value = currentState.landmark || "";
    document.getElementById("inputLocation").value = currentState.location || "";
    document.getElementById("inputMapUrl").value = currentState.mapUrl || "";
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function switchTab(tabName) {
    const isEdit = tabName === "edit";
    document.getElementById("tabEditBtn").classList.toggle("active", isEdit);
    document.getElementById("tabHistoryBtn").classList.toggle("active", !isEdit);
    document.getElementById("editForm").style.display = isEdit ? "block" : "none";
    document.getElementById("historyPanel").style.display = isEdit ? "none" : "block";
    if (!isEdit) {
        renderHistory();
    }
}

function renderHistory() {
    const container = document.getElementById("historyListContainer");
    if (!historyList.length) {
        container.innerHTML = "<p>Hozircha saqlangan tarix yo‘q.</p>";
        return;
    }

    container.innerHTML = historyList
        .map((entry, idx) => {
            const d = entry.data || {};
            return `
                <div class="history-item">
                    <div class="history-meta">${escapeHtml(entry.savedAt || "")}</div>
                    <div class="history-summary">
                        <strong>Maydon:</strong> ${escapeHtml(d.area || "-")} &middot;
                        <strong>Narx:</strong> ${escapeHtml(d.price || "-")}<br />
                        <strong>Aloqa:</strong> ${escapeHtml(d.phone || "-")} &middot;
                        <strong>TG:</strong> ${escapeHtml(d.telegram || "-")}
                    </div>
                    <button type="button" class="restore-btn" data-index="${idx}">Shu versiyani tiklash</button>
                </div>
            `;
        })
        .join("");

    container.querySelectorAll(".restore-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const i = Number(btn.getAttribute("data-index"));
            const item = historyList[i];
            if (!item) return;

            historyList.unshift({
                savedAt: new Date().toLocaleString("uz-UZ"),
                data: { ...currentState }
            });

            currentState = { ...DEFAULT_STATE, ...(item.data || {}) };
            persistAll();
            renderBanner();
            fillFormFromState();
            renderHistory();
            switchTab("edit");
        });
    });
}

const modal = document.getElementById("adminModal");

document.getElementById("openAdminBtn").addEventListener("click", () => {
    fillFormFromState();
    switchTab("edit");
    modal.classList.add("open");
});

document.getElementById("closeAdminBtn").addEventListener("click", () => {
    modal.classList.remove("open");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});

document.getElementById("tabEditBtn").addEventListener("click", () => switchTab("edit"));
document.getElementById("tabHistoryBtn").addEventListener("click", () => switchTab("history"));

document.getElementById("inputPhotoFile").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        pendingUploadedPhoto = reader.result;
    };
    reader.readAsDataURL(file);
});

document.getElementById("editForm").addEventListener("submit", (e) => {
    e.preventDefault();

    historyList.unshift({
        savedAt: new Date().toLocaleString("uz-UZ"),
        data: { ...currentState }
    });

    const urlVal = document.getElementById("inputPhotoUrl").value.trim();
    let nextPhoto = currentState.photoSrc || DEFAULT_STATE.photoSrc;
    if (pendingUploadedPhoto) {
        nextPhoto = pendingUploadedPhoto;
    } else if (urlVal) {
        nextPhoto = urlVal;
    }

    currentState = {
        photoSrc: nextPhoto,
        area: document.getElementById("inputArea").value.trim() || "___ kv.m",
        areaNote: document.getElementById("inputAreaNote").value.trim(),
        price: document.getElementById("inputPrice").value.trim() || "Kelishilgan narxda",
        phone: document.getElementById("inputPhone").value.trim() || "+998 (__) ___-__-__",
        telegram: document.getElementById("inputTelegram").value.trim() || "@________",
        landmark: document.getElementById("inputLandmark").value.trim() || DEFAULT_STATE.landmark,
        location: document.getElementById("inputLocation").value.trim() || DEFAULT_STATE.location,
        mapUrl: document.getElementById("inputMapUrl").value.trim() || DEFAULT_STATE.mapUrl
    };

    persistAll();
    renderBanner();
    modal.classList.remove("open");
});

document.getElementById("saveSnapshotBtn").addEventListener("click", () => {
    const urlVal = document.getElementById("inputPhotoUrl").value.trim();
    let snapshotPhoto = currentState.photoSrc || DEFAULT_STATE.photoSrc;
    if (pendingUploadedPhoto) {
        snapshotPhoto = pendingUploadedPhoto;
    } else if (urlVal) {
        snapshotPhoto = urlVal;
    }

    const snapshotData = {
        photoSrc: snapshotPhoto,
        area: document.getElementById("inputArea").value.trim() || currentState.area,
        areaNote: document.getElementById("inputAreaNote").value.trim(),
        price: document.getElementById("inputPrice").value.trim() || currentState.price,
        phone: document.getElementById("inputPhone").value.trim() || currentState.phone,
        telegram: document.getElementById("inputTelegram").value.trim() || currentState.telegram,
        landmark: document.getElementById("inputLandmark").value.trim() || currentState.landmark,
        location: document.getElementById("inputLocation").value.trim() || currentState.location,
        mapUrl: document.getElementById("inputMapUrl").value.trim() || currentState.mapUrl
    };

    historyList.unshift({
        savedAt: new Date().toLocaleString("uz-UZ") + " (Saqlangan nusxa)",
        data: snapshotData
    });

    persistAll();
    renderHistory();
    switchTab("history");
});

document.getElementById("resetDefaultBtn").addEventListener("click", () => {
    historyList.unshift({
        savedAt: new Date().toLocaleString("uz-UZ"),
        data: { ...currentState }
    });

    currentState = { ...DEFAULT_STATE };
    persistAll();
    renderBanner();
    fillFormFromState();
    modal.classList.remove("open");
});

renderBanner();
