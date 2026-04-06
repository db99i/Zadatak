let form1 = document.getElementById("form1");
let korak1 = document.getElementById("korak1");
let korak2 = document.getElementById("korak2");
let navigacija = document.getElementById("navigacija");
let prikazIme = document.getElementById("prikazIme");
let naslov = document.getElementById("naslov");

form1.addEventListener("submit", function(e){
    e.preventDefault();

    document.getElementById("greskaIme").textContent = "";

    let ime = document.getElementById("ime").value;

    if(ime.trim() === ""){
        document.getElementById("greskaIme").textContent =
            "Molimo unesite ime i prezime!";
        return;
    }

    prikazIme.textContent = ime;

    korak1.style.display = "none";
    korak2.style.display = "block";

    naslov.textContent = "Registracija - korak 2";
});

let form2 = document.getElementById("form2");
let korak3 = document.getElementById("korak3");
let prikazIme3 = document.getElementById("prikazIme3");
let prikazEmail3 = document.getElementById("prikazEmail3");

form2.addEventListener("submit", function(e){
    e.preventDefault();

    document.getElementById("greskaEmail").textContent = "";

    let email = document.getElementById("email").value;
    let ime = document.getElementById("ime").value;

    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regex.test(email)){
        document.getElementById("greskaEmail").textContent =
            "Email adresa nije u odgovarajucem formatu!";
        return;
    }

    prikazIme3.textContent = ime;
    prikazEmail3.textContent = email;

    korak2.style.display = "none";
    korak3.style.display = "block";

    naslov.textContent = "Registracija - korak 3";
});

let form3 = document.getElementById("form3");
let kraj = document.getElementById("kraj");

form3.addEventListener("submit", function(e){
    e.preventDefault();

    let uslovi = document.getElementById("uslovi");

    if(!uslovi.checked){
        document.getElementById("greskaUslovi").textContent =
            "Molimo prihvatite uslove registracije!";
        return;
    }

    korak3.style.display = "none";
    kraj.style.display = "block";

    naslov.style.display = "none";
    navigacija.style.display = "none";
});

let nova = document.getElementById("novaRegistracija");

nova.addEventListener("click", function(){

    location.reload();

});