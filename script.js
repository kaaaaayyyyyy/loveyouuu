/* ==========================================
   SCRIPT.JS
   PART 1
   SLIDER
========================================== */

const slides = document.querySelectorAll(".slide");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");
const slideNumber = document.getElementById("slideNumber");

let currentSlide = 0;

// =============================
// TAMPILKAN SLIDE
// =============================

function showSlide(index){

    slides.forEach((slide)=>{

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

    slideNumber.innerHTML = `${index+1} / ${slides.length}`;

}

// =============================
// NEXT
// =============================

nextBtns.forEach((btn)=>{

    btn.addEventListener("click",()=>{

        if(currentSlide < slides.length-1){

            currentSlide++;

            showSlide(currentSlide);

        }

    });

});

// =============================
// PREVIOUS
// =============================

prevBtns.forEach((btn)=>{

    btn.addEventListener("click",()=>{

        if(currentSlide > 0){

            currentSlide--;

            showSlide(currentSlide);

        }

    });

});

// =============================
// KEYBOARD
// =============================

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        if(currentSlide < slides.length-1){

            currentSlide++;

            showSlide(currentSlide);

        }

    }

    if(e.key==="ArrowLeft"){

        if(currentSlide>0){

            currentSlide--;

            showSlide(currentSlide);

        }

    }

});

// =============================
// TOUCH HP
// =============================

let touchStartX = 0;

let touchEndX = 0;

document.addEventListener("touchstart",(e)=>{

    touchStartX = e.changedTouches[0].screenX;

});

document.addEventListener("touchend",(e)=>{

    touchEndX = e.changedTouches[0].screenX;

    if(touchEndX < touchStartX-60){

        if(currentSlide < slides.length-1){

            currentSlide++;

            showSlide(currentSlide);

        }

    }

    if(touchEndX > touchStartX+60){

        if(currentSlide>0){

            currentSlide--;

            showSlide(currentSlide);

        }

    }

});

// =============================
// OPENING
// =============================

showSlide(currentSlide);

/* ==========================================
   SCRIPT.JS
   PART 2
   BOUQUET + SURAT
========================================== */

// =============================
// BOUQUET
// =============================

const flowers = document.querySelectorAll(".flower");
const bouquet = document.getElementById("bouquet");
const bouquetText = document.getElementById("bouquetText");

let totalFlower = 0;

flowers.forEach((flower)=>{

    flower.addEventListener("click",()=>{

        if(flower.classList.contains("selected")) return;

        flower.classList.add("selected");

        bouquet.innerHTML += `
            <span class="picked">
                ${flower.innerHTML}
            </span>
        `;

        totalFlower++;

        bouquetText.innerHTML =
        `${totalFlower} / ${flowers.length} bunga dipilih`;

        if(totalFlower === flowers.length){

            bouquet.innerHTML += `
                <div style="
                    width:100%;
                    text-align:center;
                    font-size:40px;
                    margin-top:15px;
                ">
                    🎀
                </div>
            `;

            bouquetText.innerHTML =
            "💐 Bouquet selesai! Ini khusus buat kamu ❤️";

        }

    });

});

// =============================
// SURAT
// =============================

const envelope = document.querySelector(".envelope");
const letter = document.querySelector(".letter");

if(envelope){

    envelope.addEventListener("click",()=>{

        letter.style.display="block";

        envelope.style.transform="scale(.9)";

        envelope.innerHTML="💌";

    });

}

/* ==========================================
   SCRIPT.JS
   PART 3
   100 ALASAN + MEMORY JAR
========================================== */

// =============================
// 10 ALASAN
// =============================

const reasons = [

"Karena sabar menghadapi setiap pertanyaan dan ceritaku. ❤️",
"Karena kamu baik.",
"Karena kamu selalu bikin aku nyaman.",
"Karena kamu selalu ada.",
"Karena kamu perhatian.",
"Karena suaramu bikin tenang.",
"Karena tawamu lucu.",
"Karena kamu penyabar.",
"Karena kamu selalu ngertiin aku.",
"Karena kamu spesial buat aku.",
"Karena kamu bikin aku ngerasa tenang",
"Karena kamu bikin hari-hariku lebih berwarna",
"Karena aku bersyukur bisa kenal dan punya kamu."

// Nanti tinggal lanjut sampai 10 yaa ❤️

];

const reasonNumber = document.getElementById("reasonNumber");
const reasonText = document.getElementById("reasonText");
const nextReason = document.getElementById("nextReason");

let reasonIndex = 0;

if(nextReason){

nextReason.addEventListener("click",()=>{

reasonIndex++;

if(reasonIndex>=reasons.length){

reasonIndex=0;

}

reasonNumber.innerHTML=reasonIndex+1;

reasonText.innerHTML=reasons[reasonIndex];

});

}

// =============================
// MEMORY JAR
// =============================

const memories=[

"💌 Masih inget pertama kali chat?",
"📞 Pertama kali VC sama kamu.",
"😂 Pertama kali kita ketawa bareng.",
"🥹 Pertama kali kamu bikin aku salting.",
"🌸 Hari dimana aku sadar aku sayang kamu.",
"❤️ Momen favoritku adalah saat sama kamu."

];

const memoryButton=document.getElementById("memoryButton");

const memoryJar=document.getElementById("memoryJar");

if(memoryButton){

memoryButton.addEventListener("click",()=>{

let random=Math.floor(Math.random()*memories.length);

memoryJar.innerHTML=memories[random];

});

}

/* ==========================================
   SCRIPT.JS
   PART 4
   MUSIC + POPUP + CONFETTI
========================================== */

// =============================
// BACKGROUND MUSIC
// =============================

const bgMusic = document.getElementById("bgMusic");
let musicStarted = false;

// Musik mulai saat pertama kali klik
document.addEventListener("click", () => {

    if (bgMusic && !musicStarted) {

        bgMusic.play().catch(() => {});

        musicStarted = true;

    }

}, { once: true });


// =============================
// LOVE BUTTON
// =============================

const loveButton = document.getElementById("loveButton");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

if(loveButton){

    loveButton.addEventListener("click",()=>{

        popup.style.display="flex";

        createConfetti();

    });

}

if(closePopup){

    closePopup.addEventListener("click",()=>{

        popup.style.display="none";

    });

}


// =============================
// CONFETTI
// =============================

function createConfetti(){

    const container = document.querySelector(".confetti");

    if(!container) return;

    container.innerHTML="";

    const colors = [

        "#ff4f8d",
        "#ff8cc8",
        "#ffd166",
        "#7ed6ff",
        "#ffffff"

    ];

    for(let i=0;i<120;i++){

        const item=document.createElement("span");

        item.style.left=Math.random()*100+"%";

        item.style.top="-20px";

        item.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        item.style.animationDuration=
        (3+Math.random()*3)+"s";

        item.style.animationDelay=
        Math.random()+"s";

        item.style.transform=
        `rotate(${Math.random()*360}deg)`;

        container.appendChild(item);

    }

}


// =============================
// HEART ANIMATION
// =============================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=
    (18+Math.random()*22)+"px";

    heart.style.animationDuration=
    (5+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,800);


// =============================
// SPARKLE
// =============================

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=Math.random()*100+"vh";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },2000);

}

setInterval(createSparkle,600);

/* ==========================================
   SCRIPT.JS
   PART 5
   EXTRA EFFECT
========================================== */

// =============================
// TYPEWRITER EFFECT
// =============================

function typeWriter(element, text, speed = 40) {

    if (!element) return;

    element.innerHTML = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            element.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, speed);

        }

    }

    typing();

}

// =============================
// ANIMASI SAAT SLIDE BERUBAH
// =============================

slides.forEach(slide => {

    slide.addEventListener("transitionend", () => {

        slide.style.transform = "scale(1)";

    });

});

function animateSlide() {

    slides[currentSlide].style.transform = "scale(0.98)";

}

nextBtns.forEach(btn => {

    btn.addEventListener("click", animateSlide);

});

prevBtns.forEach(btn => {

    btn.addEventListener("click", animateSlide);

});

// =============================
// PHOTO EFFECT
// =============================

const photos = document.querySelectorAll(".photo img");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        photo.classList.toggle("zoom");

    });

});

// =============================
// KLIK LOVE COUPON
// =============================

const coupons = document.querySelectorAll(".coupon");

coupons.forEach(coupon => {

    coupon.addEventListener("click", () => {

        coupon.style.background =
            "rgba(255,255,255,.35)";

        coupon.innerHTML += `
            <p style="
                margin-top:15px;
                font-weight:bold;
            ">
                ❤️ Coupon berhasil diambil ❤️
            </p>
        `;

    });

});

// =============================
// SCROLL KE ATAS SAAT PINDAH
// =============================

function resetScroll() {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

nextBtns.forEach(btn=>{

    btn.addEventListener("click",resetScroll);

});

prevBtns.forEach(btn=>{

    btn.addEventListener("click",resetScroll);

});

// =============================
// UCAPAN TERAKHIR
// =============================

console.log("❤️ Happy 1 Month ❤️");
console.log("Semoga hubungan kalian langgeng yaa 🤍");