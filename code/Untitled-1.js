let turno = "X";
let finito = false;

function gioca(numero) {
    let cella = document.getElementById("c" + numero);
    if (cella.textContent === "" && !finito) {
        cella.textContent = turno;
        if (
            (document.getElementById("c0").textContent === turno && document.getElementById("c1").textContent === turno && document.getElementById("c2").textContent === turno) ||
            (document.getElementById("c3").textContent === turno && document.getElementById("c4").textContent === turno && document.getElementById("c5").textContent === turno) ||
            (document.getElementById("c6").textContent === turno && document.getElementById("c7").textContent === turno && document.getElementById("c8").textContent === turno) ||
            (document.getElementById("c0").textContent === turno && document.getElementById("c3").textContent === turno && document.getElementById("c6").textContent === turno) ||
            (document.getElementById("c1").textContent === turno && document.getElementById("c4").textContent === turno && document.getElementById("c7").textContent === turno) ||
            (document.getElementById("c2").textContent === turno && document.getElementById("c5").textContent === turno && document.getElementById("c8").textContent === turno) ||
            (document.getElementById("c0").textContent === turno && document.getElementById("c4").textContent === turno && document.getElementById("c8").textContent === turno) ||
            (document.getElementById("c2").textContent === turno && document.getElementById("c4").textContent === turno && document.getElementById("c6").textContent === turno)
        ) {
            document.getElementById("messaggio").textContent = turno + " ha vinto!";
            finito = true;
        } else if (
            document.getElementById("c0").textContent !== "" &&
            document.getElementById("c1").textContent !== "" &&
            document.getElementById("c2").textContent !== "" &&
            document.getElementById("c3").textContent !== "" &&
            document.getElementById("c4").textContent !== "" &&
            document.getElementById("c5").textContent !== "" &&
            document.getElementById("c6").textContent !== "" &&
            document.getElementById("c7").textContent !== "" &&
            document.getElementById("c8").textContent !== ""
        ) {
            document.getElementById("messaggio").textContent = "Pareggio!";
            finito = true;
        } else {
            turno = turno === "X" ? "O" : "X";
        }
    }
}

function ricomincia() {
    for (let i = 0; i < 9; i++) {
        document.getElementById("c" + i).textContent = "";
    }
    document.getElementById("messaggio").textContent = "";
    turno = "X";
    finito = false;
}

document.getElementById("ricomincia").addEventListener("click", ricomincia);
