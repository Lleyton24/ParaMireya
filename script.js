let yesScale = 1;
let noScale = 1;

function showMessage(response) {

  if (response === "No") {
    const noButton = document.getElementById("no-button");
    const yesButton = document.getElementById("yesButton");

    const maxWidth = window.innerWidth - noButton.offsetWidth;
    const maxHeight = window.innerHeight - noButton.offsetHeight;

    noButton.style.position = "absolute";

    document.getElementsByClassName("image")[0].src = "gun.gif";

    const randomX = Math.max(0, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(0, Math.floor(Math.random() * maxHeight));

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

    document.getElementById("question").textContent =
      "Buen intento, pero no puedes escapar tan fácilmente!";
    document.getElementById("name").style.display = "none";

    // 💓 YES crece y late
    yesScale += 0.3;
    yesButton.style.transform = `scale(${yesScale})`;
    yesButton.style.transition = "transform 0.3s ease";
    yesButton.classList.add("heartbeat");

    // 😈 NO se hace más pequeño
    noScale -= 0.1;
    if (noScale > 0.3) {
      noButton.style.transform = `scale(${noScale})`;
    }
  }

  if (response === "Yes") {
    
    document.getElementById("name").remove();
    document.getElementById("no-button").remove();

    const yesMessage = document.getElementById("question");
    yesMessage.textContent =
      "¡Sabía que dirías que sí! 💖 Nos vemos el 14, Chiquitita.";
    yesMessage.style.display = "block";
    yesMessage.style.fontSize = "28px";

    document.getElementsByClassName("image")[0].src = "dance.gif";

    document.getElementById("yesButton").remove();

        // 🎵 Música romántica
    const music = document.getElementById("romanticMusic");
    music.volume = 0.7;
    music.play().catch(e => console.log("Autoplay bloqueado"));

    // 🎉 Confetti épico
    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    document.body.style.background = 
    "linear-gradient(rgba(255,154,158,0.5), rgba(250,208,196,0.5)), url('girasol.jpg')";
    document.body.style.backgroundSize = "cover";

  }
}
