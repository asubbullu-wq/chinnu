// Elements
const surpriseBtn = document.getElementById("surpriseBtn");
const continueBtn = document.getElementById("continueBtn");
const giftBox = document.getElementById("giftBox");

// Background Music
const music = new Audio("music.mp3");
music.loop = true;

// Open Gift Popup
surpriseBtn.addEventListener("click", () => {
    giftBox.style.display = "flex";
    createConfetti();

    music.play().catch(() => {
        console.log("Music autoplay blocked until user interaction.");
    });
});

// Continue Button
continueBtn.addEventListener("click", () => {

    alert(
`🎉 Happy Birthday! 🎂

May your life always be filled with happiness,
good health, success and endless smiles.

Have a wonderful birthday! ❤️`
    );

    giftBox.style.display = "none";
});

// Confetti Effect
function createConfetti(){

    for(let i=0;i<80;i++){

        let confetti=document.createElement("div");

        confetti.innerHTML="🎉";

        confetti.style.position="fixed";
        confetti.style.left=Math.random()*100+"vw";
        confetti.style.top="-30px";
        confetti.style.fontSize=(20+Math.random()*20)+"px";
        confetti.style.zIndex="9999";
        confetti.style.transition="4s linear";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.style.transform=
            "translateY(120vh) rotate("+
            (Math.random()*720)+"deg)";

            confetti.style.opacity="0";

        },50);

        setTimeout(()=>{
            confetti.remove();
        },4500);

    }

}

// Falling Stars

setInterval(()=>{

let star=document.createElement("div");

star.className="star";

star.innerHTML="✨";

star.style.left=Math.random()*100+"vw";

star.style.animationDuration=(3+Math.random()*3)+"s";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},6000);

},300);

// Auto Scroll Effect

setTimeout(()=>{

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

},8000);