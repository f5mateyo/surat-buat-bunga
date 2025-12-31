function bukaSurat() {
    document.querySelector(".envelope").style.transform = "scale(0)";
    document.getElementById("card").classList.add("show");
    document.getElementById("musik").play();

    const teks = document.getElementById("pesan").dataset.text;
    ketikText(teks, document.getElementById("pesan"));
}

/* DATA NAMA & PESAN */
const data = {
    ruidesu: {
        nama: "Ruidesu",
        pesan: "Terima kasih sudah bertahan sejauh ini 🤍 Semoga tahun ini lebih lembut untukmu."
    },
    sayang: {
        nama: "Sayang",
        pesan: "Tahun baru, aku masih ingin bersamamu ✨"
    }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (id && data[id]) {
    document.getElementById("nama").innerText = "Hai " + data[id].nama;
    document.getElementById("pesan").innerText = data[id].pesan;
}

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";
    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 400);

function ketikText(teks, elemen, speed = 40) {
    let i = 0;
    elemen.innerHTML = "";
    const interval = setInterval(() => {
        elemen.innerHTML += teks.charAt(i);
        i++;
        if (i >= teks.length) clearInterval(interval);
    }, speed);
}

function ketikText(teks, elemen, speed = 40) {
    let i = 0;
    elemen.innerHTML = "";

    const interval = setInterval(() => {
        if (teks[i] === "\n") {
            elemen.innerHTML += "<br>";
        } else {
            elemen.innerHTML += teks[i];
        }
        i++;

        if (i >= teks.length) clearInterval(interval);
    }, speed);
}