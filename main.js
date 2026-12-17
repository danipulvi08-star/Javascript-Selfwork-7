// Temperatura scelta dall'utente (prompt restituisce testo, quindi la converto in numero)
const temperatura = Number(prompt("Inserisci la temperatura:"));

// ---------- VERSIONE 1: if / else ----------
if (temperatura < -10) {
  console.log("copriti...ancora ti raffreddi");
} else if (temperatura < 0) {
  console.log("non è tanto il freddo quanto l'umidità");
} else if (temperatura < 20) {
  console.log("non ci sono più le mezze stagioni");
} else if (temperatura < 30) {
  console.log("mi dia una peroni sudata");
} else {
  console.log("lu mare, lu sole, lu ientu");
}


// ---------- VERSIONE 2: switch ----------
switch (true) {
  case temperatura < -10:
    console.log("copriti...ancora ti raffreddi");
    break;
  case temperatura < 0:
    console.log("non è tanto il freddo quanto l'umidità");
    break;
  case temperatura < 20:
    console.log("non ci sono più le mezze stagioni");
    break;
  case temperatura < 30:
    console.log("mi dia una peroni sudata");
    break;
  default:
    console.log("lu mare, lu sole, lu ientu");
}