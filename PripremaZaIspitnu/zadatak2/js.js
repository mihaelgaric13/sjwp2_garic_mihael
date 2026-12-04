
// Varijable
let cekanje = false;
let zapocelo = false;
let vrijemePocetka;
let timer;
let najboljeVrijeme = null;

// Elementi stranice
const pokreni = document.getElementById("pokreni");
const pravokutnik = document.getElementById("pravokutnik");
const poruka = document.getElementById("poruka");
const vrijeme = document.getElementById("vrijeme");
const najbolje = document.getElementById("najbolje");

// Pokretanje igre
pokreni.addEventListener("click", function() {

    // Sprječava pokretanje više igara istovremeno
    if (cekanje || zapocelo) {
        return;
    }

    cekanje = true;

    pravokutnik.style.backgroundColor = "red";
    poruka.textContent = "Čekaj da pravokutnik pozeleni...";
    vrijeme.textContent = "Vrijeme reakcije: -";

    // Nasumično čekanje od 2 do 5 sekundi
    let nasumicnoVrijeme = Math.floor(Math.random() * 3000) + 2000;

    timer = setTimeout(function() {

        pravokutnik.style.backgroundColor = "green";

        cekanje = false;
        zapocelo = true;

        vrijemePocetka = Date.now();

        poruka.textContent = "KLIKNI SADA!";

    }, nasumicnoVrijeme);

});

// Klik na pravokutnik
pravokutnik.addEventListener("click", function() {

    // Ako je klik prije promjene boje
    if (cekanje) {

        clearTimeout(timer);

        cekanje = false;

        pravokutnik.style.backgroundColor = "gray";

        poruka.textContent = "Prerano! Pokušaj ponovno.";

        return;
    }

    // Ako je igra završena ili nije pokrenuta
    if (!zapocelo) {
        return;
    }

    // Mjerenje vremena reakcije
    let rezultat = Date.now() - vrijemePocetka;

    zapocelo = false;

    pravokutnik.style.backgroundColor = "gray";

    poruka.textContent = "Bravo! Uspio si!";

    vrijeme.textContent =
        "Vrijeme reakcije: " + rezultat + " ms";

    // Provjera najboljeg vremena
    if (najboljeVrijeme === null || rezultat < najboljeVrijeme) {

        najboljeVrijeme = rezultat;

        najbolje.textContent =
            "Najbolje vrijeme: " + najboljeVrijeme + " ms";
    }

});
