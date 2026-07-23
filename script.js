/* =====================================
        FLOATING HEARTS
===================================== */

const heartContainer = document.getElementById("heart-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 28) + "px";

    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    heart.style.opacity = Math.random();

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

setInterval(createHeart, 350);


/* =====================================
        REASONS I LOVE YOU
===================================== */

const reasons = [

"O dese thata",

"Just one text from you makes my day", 

"O cute thata when you giggle", 

"You give me butterflies - I wish you could've seen me mabane nakwe ke bolela lwena", 

"I just adore you.", 

"Hai suka - your favorite saying - I love that so much about you.", 

"You feel like home.", 

"My heart feels at home with you", 

"You teach tiktok dances",

"I love your beautiful heart.",

"You inspire me, especially academically",

"I admire your kindness.",

"I just love you Lee",

"I love how caring you are.",

"You always made me feel at peace.",

"You have the most beautiful soul.",

"You are incredibly intelligent and I want my babies to take after you eish.",

"I love your sense of humor.",

"You are my favorite chapter in life.",

"You make the world feel softer.",

"I love your beautiful eyes.",

"You taught me what genuine love feels like.",

"You'll always have a special place in my heart.",

"If I had another chance, I'd choose you all over again.",

"My heart still smiles whenever I think about you."

];

let reasonIndex = 0;

const reasonButton = document.getElementById("loveButton");

const reasonText = document.getElementById("reasonText");

reasonButton.addEventListener("click", () => {

    reasonText.style.opacity = 0;

    setTimeout(() => {

        reasonText.textContent = reasons[reasonIndex];

        reasonText.style.opacity = 1;

        reasonIndex++;

        if (reasonIndex >= reasons.length) {

            reasonIndex = 0;

        }

    }, 250);

});


/* =====================================
            LIGHTBOX
===================================== */

const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightbox-image");

const closeButton = document.getElementById("close");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImage.src = image.src;

    });

});

closeButton.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.classList.remove("active");

    }

});


/* =====================================
        SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(

"#gallery, #letter, #reasons, footer"

);

function revealOnScroll() {

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 120) {

            element.classList.add("reveal");

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =====================================
        NAVBAR SHADOW
===================================== */

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        navbar.style.boxShadow =
            "0 10px 30px rgba(255,79,139,.18)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


/* =====================================
        HERO PARALLAX
===================================== */

const hero = document.getElementById("hero");

window.addEventListener("scroll", () => {

    const offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.4 + "px";

});


/* =====================================
        BUTTON RIPPLE EFFECT
===================================== */

const buttons = document.querySelectorAll("button, .hero-btn");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const diameter = Math.max(

            this.clientWidth,

            this.clientHeight

        );

        ripple.style.width = diameter + "px";
        ripple.style.height = diameter + "px";

        ripple.style.position = "absolute";
        ripple.style.borderRadius = "50%";
        ripple.style.background = "rgba(255,255,255,.4)";
        ripple.style.transform = "scale(0)";
        ripple.style.animation = "ripple .6s linear";
        ripple.style.pointerEvents = "none";

        const rect = this.getBoundingClientRect();

        ripple.style.left =
            e.clientX - rect.left - diameter / 2 + "px";

        ripple.style.top =
            e.clientY - rect.top - diameter / 2 + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* =====================================
        RIPPLE ANIMATION
===================================== */

const rippleStyle = document.createElement("style");

rippleStyle.innerHTML = `

@keyframes ripple{

from{

transform:scale(0);
opacity:1;

}

to{

transform:scale(4);
opacity:0;

}

}

`;

document.head.appendChild(rippleStyle);


/* =====================================
        LETTER FADE-IN
===================================== */

const letterParagraphs = document.querySelectorAll(

".letter-card p"

);

letterParagraphs.forEach((paragraph, index) => {

    paragraph.style.opacity = "0";

    paragraph.style.transform = "translateY(20px)";

    setTimeout(() => {

        paragraph.style.transition = ".8s";

        paragraph.style.opacity = "1";

        paragraph.style.transform = "translateY(0)";

    }, 1200 + (index * 400));

});


/* =====================================
        TITLE ANIMATION
===================================== */

window.addEventListener("load", () => {

    document.querySelector(".hero-content").animate(

        [

            {

                opacity: 0,

                transform: "translateY(40px)"

            },

            {

                opacity: 1,

                transform: "translateY(0)"

            }

        ],

        {

            duration: 1500,

            easing: "ease"

        }

    );

});


/* =====================================
        CONSOLE MESSAGE ❤️
===================================== */

console.log(
"Made with love for Lethabo ❤️"
);