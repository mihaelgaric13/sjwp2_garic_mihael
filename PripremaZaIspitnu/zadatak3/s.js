

// Pitanja i odgovori
const pitanja = [

    {
        pitanje: "Koji je glavni grad Hrvatske?",
        odgovori: ["Split", "Zagreb", "Rijeka"],
        tocno: 1
    },

    {
        pitanje: "Koliko je 5 + 5?",
        odgovori: ["10", "15", "20"],
        tocno: 0
    },

    {
        pitanje: "Koji planet je najbliži Suncu?",
        odgovori: ["Mars", "Venera", "Merkur"],
        tocno: 2
    },

    {
        pitanje: "Koja životinja je poznata kao kralj životinja?",
        odgovori: ["Lav", "Tigar", "Slon"],
        tocno: 0
    },

    {
        pitanje: "Koliko dana ima tjedan?",
        odgovori: ["5", "6", "7"],
        tocno: 2
    }

];

// Varijable
let trenutnoPitanje = 0;
let bodovi = 0;
let vrijeme = 10;
let timer;
let odgovoreno = false;

// Elementi stranice
const pitanje = document.getElementById("pitanje");
const odgovori = document.getElementById("odgovori");
const poruka = document.getElementById("poruka");
const timerElement = document.getElementById("timer");
const rezultat = document.getElementById("rezultat");
const pokreni = document.getElementById("pokreni");
const brojPitanja = document.getElementById("brojPitanja");

// Pokretanje kviza
pokreni.addEventListener("click", function() {

    clearInterval(timer);

    trenutnoPitanje = 0;
    bodovi = 0;

    pokreni.style.display = "none";
    rezultat.textContent = "";

    prikaziPitanje();

});

// Prikaz pitanja
function prikaziPitanje() {

    odgovoreno = false;
    vrijeme = 10;

    poruka.textContent = "";

    brojPitanja.textContent =
        "Pitanje " + (trenutnoPitanje + 1) + " / 5";

    pitanje.textContent =
        pitanja[trenutnoPitanje].pitanje;

    odgovori.innerHTML = "";

    // Izrada gumba za odgovore
    pitanja[trenutnoPitanje].odgovori.forEach(function(odgovor, index) {

        let gumb = document.createElement("button");

        gumb.textContent = odgovor;

        gumb.addEventListener("click", function() {
            provjeriOdgovor(index);
        });

        odgovori.appendChild(gumb);

    });

    timerElement.textContent = "Vrijeme: " + vrijeme;

    // Odbrojavanje 10 sekundi
    timer = setInterval(function() {

        vrijeme--;

        timerElement.textContent = "Vrijeme: " + vrijeme;

        if (vrijeme <= 0) {

            clearInterval(timer);

            odgovoreno = true;

            poruka.textContent = "Vrijeme je isteklo!";
            poruka.style.color = "red";

            setTimeout(sljedecePitanje, 2000);

        }

    }, 1000);

}

// Provjera odgovora
function provjeriOdgovor(index) {

    if (odgovoreno) {
        return;
    }

    odgovoreno = true;

    clearInterval(timer);

    if (index === pitanja[trenutnoPitanje].tocno) {

        poruka.textContent = "Točan odgovor! Bravo!";
        poruka.style.color = "lightgreen";

        bodovi++;

    } else {

        poruka.textContent = "Netočan odgovor!";
        poruka.style.color = "red";

    }

    // Nakon 2 sekunde sljedeće pitanje
    setTimeout(sljedecePitanje, 2000);

}

// Sljedeće pitanje
function sljedecePitanje() {

    trenutnoPitanje++;

    if (trenutnoPitanje < pitanja.length) {

        prikaziPitanje();

    } else {

        krajKviza();

    }

}

// Kraj kviza
function krajKviza() {

    clearInterval(timer);

    pitanje.textContent = "Kviz je završen!";

    brojPitanja.textContent = "";

    odgovori.innerHTML = "";

    timerElement.textContent = "";

    poruka.textContent = "";

    rezultat.textContent =
        "Osvojio/la si " + bodovi + " / 5 bodova!";

    pokreni.textContent = "Nova igra";

    pokreni.style.display = "block";

}
