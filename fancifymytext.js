function makeBigger() {
  document.getElementById("text").style.fontSize = "24pt";
}

function changeStyle() {
  const text = document.getElementById("text");
  const fancy = document.getElementById("fancy").checked;
  text.style.fontWeight = fancy ? "bold" : "normal";
  text.style.color = fancy ? "blue" : "";
  text.style.textDecoration = fancy ? "underline" : "none";
}

function moo() {
  const text = document.getElementById("text");
  const sentences = text.value.toUpperCase().split(".");
  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].replace(/(\S)(\s*)$/, "$1-Moo$2");
  }
  text.value = sentences.join(".");
}
