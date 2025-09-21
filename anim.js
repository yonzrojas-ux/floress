// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Secrets I have held in my heart ❤", time:2 },
  { text:  "Are harder to hide than I thought", time: 4 },
  { text: "Maybe I just wanna be yours", time: 10 },
    { text:  "I wanna be yours, I wanna be yours", time: 13 },
  { text:  " ta que me da sueño on",time:19 },
  { text: "Let me be your leccy meter", time: 36 },
  {text: "And I'll never run out", time: 42 },
  {text: "Let me be the portable heater", time: 44 },
  {text: "That you'll get cold without", time:48 },
  {text: "I wanna be your setting lotion (wanna be)", time:52 },
  {text: "Hold your hair in deep devotion (How deep?)", time: 56 },
  {text: "At least as deep as the Pacific Ocean", time: 60 },
  {text: "Now I wanna be yours", time: 64 },
  {text: "Secrets I have held in my heart", time: 70 },
  {text: "Are harder to hide than I thought", time: 72 },
  {text: "Maybe I just wanna be yours", time: 78 },
  




]  
    
    
    
    
    // Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);