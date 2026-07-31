/* ==========================================
   GALLERY.JS
   Premium Gallery Functions
========================================== */

const galleryImages = [...document.querySelectorAll(".photo img")];
const lightbox = document.querySelector(".lightbox");
const preview = document.getElementById("preview");
const closeBtn = document.querySelector(".close");

let currentIndex = 0;

/* ==========================================
   OPEN LIGHTBOX
========================================== */

function openLightbox(index){

    currentIndex = index;

    preview.src = galleryImages[index].src;

    lightbox.style.display = "flex";

    document.body.style.overflow = "hidden";

}

/* ==========================================
   CLOSE LIGHTBOX
========================================== */

function closeLightbox(){

    lightbox.style.display = "none";

    document.body.style.overflow = "auto";

}

/* ==========================================
   NEXT IMAGE
========================================== */

function nextImage(){

    currentIndex++;

    if(currentIndex >= galleryImages.length){

        currentIndex = 0;

    }

    preview.src = galleryImages[currentIndex].src;

}

/* ==========================================
   PREVIOUS IMAGE
========================================== */

function previousImage(){

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = galleryImages.length - 1;

    }

    preview.src = galleryImages[currentIndex].src;

}

/* ==========================================
   CLICK EVENTS
========================================== */

galleryImages.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        openLightbox(index);

    });

});

closeBtn.addEventListener("click",closeLightbox);

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        closeLightbox();

    }

});

/* ==========================================
   KEYBOARD SUPPORT
========================================== */

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display!=="flex") return;

    switch(e.key){

        case "Escape":
            closeLightbox();
            break;

        case "ArrowRight":
            nextImage();
            break;

        case "ArrowLeft":
            previousImage();
            break;
    }

});

/* ==========================================
   TOUCH SWIPE SUPPORT
========================================== */

let startX = 0;

preview.addEventListener("touchstart",(e)=>{

    startX = e.touches[0].clientX;

});

preview.addEventListener("touchend",(e)=>{

    let endX = e.changedTouches[0].clientX;

    if(startX-endX>50){

        nextImage();

    }else if(endX-startX>50){

        previousImage();

    }

});

/* ==========================================
   DOUBLE CLICK / DOUBLE TAP HEART
========================================== */

preview.addEventListener("dblclick",(e)=>{

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = e.clientX+"px";

    heart.style.top = e.clientY+"px";

    heart.style.fontSize = "40px";

    heart.style.pointerEvents = "none";

    heart.style.transition = "all 1s ease";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform = "translateY(-120px) scale(2)";

        heart.style.opacity = "0";

    },20);

    setTimeout(()=>{

        heart.remove();

    },1000);

});

/* ==========================================
   IMAGE PRELOAD
========================================== */

galleryImages.forEach(img=>{

    const preload = new Image();

    preload.src = img.src;

});

console.log("📸 Gallery Ready!");