 function analizza() {
    let testo = document.getElementById("testoinput").value.toLowerCase();
    let conteggio = 0;
    let target = "a";
    let cercatore = document.getElementById("cercatoresimboli")

    for (let i = 0; i < testo.length; i++) {
        if (target.includes(testo[i])) {
            conteggio++;
        }
    }

    let output = document.getElementById("testorisultato");
    output.innerText = "Abbiamo trovato " + conteggio + " lettere 'a'";

    if (conteggio > 10) {
        output.style.fontSize = "24px";
    } else {
        output.style.fontSize = "16px";
    }
     for (let i = 0; i < testo.length; i++) {
        if (!testo.includes("@")){
            cercatore.innerText = "bene hai trtry qulcuno !"
        }
     }
}