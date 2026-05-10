function makeBigger() {
  document.getElementById("textbox").style.fontSize = "24pt";
}

function onStyleChange() {
  var textbox = document.getElementById("textbox");
  if (document.getElementById("fancy").checked) {
    textbox.style.fontWeight = "bold";
    textbox.style.color = "blue";
    textbox.style.textDecoration = "underline";
  } else if (document.getElementById("boring").checked) {
    textbox.style.fontWeight = "normal";
    textbox.style.color = "";
    textbox.style.textDecoration = "none";
  }
}

function moo() {
  var textbox = document.getElementById("textbox");
  var text = textbox.value.toUpperCase();
  var parts = text.split(".");
  for (var i = 0; i < parts.length - 1; i++) {
    var trimmed = parts[i].trim();
    if (trimmed.length === 0) {
      continue;
    }
    var words = trimmed.split(" ");
    words[words.length - 1] = words[words.length - 1] + "-Moo";
    parts[i] = words.join(" ");
  }
  textbox.value = parts.join(". ");
}
