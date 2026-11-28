
// ===============================
// ANIMASI BUNGA KECIL
// ===============================

const flowerContainer = document.getElementById("flower-container");

const flowers = ["✿", "❀", "✽", "🌸"];

function createFlower() {

    const flower = document.createElement("span");

    flower.classList.add("floating-flower");

    // Memilih bentuk bunga secara acak
    flower.innerHTML = flowers[
        Math.floor(Math.random() * flowers.length)
    ];

    // Posisi bunga secara acak
    flower.style.left = Math.random() * 100 + "vw";

    // Ukuran bunga kecil
    flower.style.fontSize = (10 + Math.random() * 9) + "px";

    // Kecepatan jatuh bunga
    const duration = 8 + Math.random() * 7;

    flower.style.animationDuration = duration + "s";

    flowerContainer.appendChild(flower);

    // Menghapus bunga setelah animasi selesai
    setTimeout(() => {
        flower.remove();
    }, duration * 1000);
}

// Membuat bunga secara berkala
setInterval(createFlower, 1100);


// ===============================
// TAHUN OTOMATIS DI FOOTER
// ===============================

document.getElementById("year").textContent =
    new Date().getFullYear();
