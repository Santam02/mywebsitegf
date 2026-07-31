/* ==========================================
   MAIN JAVASCRIPT
========================================== */

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1200);
});

/* ==========================================
   FLOATING HEARTS
========================================== */

const heartsContainer = document.querySelector(".floating-hearts");

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("span");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    heart.style.animationDelay = "0s";

    heart.style.opacity = Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);

}

setInterval(createHeart, 350);

/* ==========================================
   SCROLL REVEAL
========================================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".card,.hero-content,.hero-image").forEach(item => {

    observer.observe(item);

});

/* ==========================================
   SMOOTH BUTTON RIPPLE
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(e){

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = diameter + "px";

        circle.style.height = diameter + "px";

        circle.style.left = e.offsetX - diameter/2 + "px";

        circle.style.top = e.offsetY - diameter/2 + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(()=>{
            circle.remove();
        },600);

    });

});

/* ==========================================
   MUSIC AUTO PLAY
========================================== */

const music = document.getElementById("bgMusic");

if(music){

    music.volume = 0.35;

    document.body.addEventListener("click",()=>{

        music.play().catch(()=>{});

    },{once:true});

}

/* ==========================================
   SCROLL TO TOP
========================================== */

const topButton = document.createElement("button");

topButton.innerHTML = "❤️";

topButton.id = "scrollTop";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.right = "20px";
topButton.style.bottom = "20px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.borderRadius = "50%";
topButton.style.border = "none";
topButton.style.cursor = "pointer";
topButton.style.fontSize = "22px";
topButton.style.display = "none";
topButton.style.zIndex = "999";
topButton.style.background = "#ff4d88";
topButton.style.color = "#fff";

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topButton.style.display = "block";

    }else{

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ==========================================
   CONFETTI FUNCTION
========================================== */

function launchConfetti(){

    for(let i=0;i<80;i++){

        const piece = document.createElement("div");

        piece.className = "confetti";

        piece.style.left = Math.random()*100+"vw";

        piece.style.animationDelay = Math.random()*2+"s";

        piece.style.background = 'hsl(${Math.random()*360},100%,60%)';

        document.body.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },6000);

    }

}

/* ==========================================
   EXPOSE GLOBAL FUNCTION
========================================== */

window.launchConfetti = launchConfetti;

console.log("❤️ Romantic Website Loaded Successfully ❤️");