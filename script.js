// ===== ПОИСК ЭЛЕМЕНТОВ =====

const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

const musicToggle = document.getElementById("music-toggle");

const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

let isMusicOn = false;
let currentAudio = document.querySelector(".tab-content audio");

// ===== ФОНЫ (если используются табы) =====

const gradients = {
    intro: "linear-gradient(to bottom, #2b0000, #0f0000)",
    history: "linear-gradient(to bottom, #2b0000, #150000)",
    security: "linear-gradient(to bottom, #250000, #100000)",
    boot: "linear-gradient(to bottom, #200000, #0a0000)",
    grub: "linear-gradient(to bottom, #1a0000, #050000)",
    systemd: "linear-gradient(to bottom, #180000, #050000)"
};

// ===== ПЕРЕКЛЮЧЕНИЕ ТАБОВ =====

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        // Активные кнопки
        tabs.forEach(btn => btn.classList.remove("active"));
        contents.forEach(section => section.classList.remove("active"));

        tab.classList.add("active");

        const target = tab.dataset.tab;
        const newContent = document.getElementById(target);

        if (!newContent) return;

        newContent.classList.add("active");

        // Музыка
        if (currentAudio) currentAudio.pause();
        currentAudio = newContent.querySelector("audio");

        if (isMusicOn && currentAudio) {
            currentAudio.play();
        }

        // Смена фона
        if (gradients[target]) {
            document.body.style.background = gradients[target];
        }
    });
});

// ===== КНОПКА МУЗЫКИ (ЕСЛИ ЕСТЬ) =====

if (musicToggle) {
    musicToggle.addEventListener("click", () => {
        isMusicOn = !isMusicOn;

        if (isMusicOn && currentAudio) {
            currentAudio.play();
            musicToggle.textContent = "🎵 Музыка: вкл";
        } else {
            if (currentAudio) currentAudio.pause();
            musicToggle.textContent = "🎵 Музыка: выкл";
        }
    });
}

// Увеличение картинки по клику
document.querySelectorAll(".zoom-img").forEach(img => {
    img.addEventListener("click", () => {
        if (!modal || !modalImg) return;

        modal.classList.add("show");   // показываем модалку
        modalImg.src = img.src;
    });
});

// Закрытие
if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("show");
        modalImg.src = "";
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("show");
            modalImg.src = "";
        }
    });
}
