const audio = document.getElementById("audio");

audio.volume = 0.8;

audio.addEventListener("play", () => {
    document.title = "🎵 Reproduciendo...";
});

audio.addEventListener("pause", () => {
    document.title = "Te quiero a las 10 de la mañana";
});