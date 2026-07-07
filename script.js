// ======================================
// Wedding Portfolio JavaScript
// Akash ❤️ Aritika
// ======================================

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ======================================
// Fade Animation
// ======================================

const cards = document.querySelectorAll(".album-card");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

cards.forEach(card=>{

    observer.observe(card);

});

// ======================================
// Scroll To Top Button
// ======================================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.classList.add("show");

    }else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ======================================
// Card Hover Animation
// ======================================

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateX=(y-rect.height/2)/18;

        const rotateY=(rect.width/2-x)/18;

        card.style.transform=

        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="perspective(1000px) rotateX(0) rotateY(0)";

    });

});

// ======================================
// Hero Fade Text
// ======================================

const heroTitle=document.querySelector(".overlay h1");

if(heroTitle){

    let visible=true;

    setInterval(()=>{

        heroTitle.style.opacity=visible?0.92:1;

        visible=!visible;

    },1800);

}

// ======================================
// Footer Year
// ======================================

const footer=document.querySelector("footer p");

// if(footer){

//     footer.innerHTML=

//     `Akash ❤️ Aritika Wedding Memories | © ${new Date().getFullYear()}`;

// }
if(footer){
    footer.innerHTML=
    `Akash ❤️ Aritika Wedding Memories | © 2025`;
}


// ======================================
// Console
// ======================================

console.log("Wedding Portfolio Loaded Successfully ❤️");