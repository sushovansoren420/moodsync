// =======================================================
// MoodSync Hero Animations
// =======================================================

document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin();

    // ==========================================
    // GSAP INTRO
    // ==========================================

    const tl = gsap.timeline();

    tl.from(".custom-navbar", {

        y: -60,

        opacity: 0,

        duration: 1,

        ease: "power3.out"

    })

    .from(".hero-badge", {

        y: 25,

        opacity: 0,

        duration: .8

    }, "-=.5")

    .from(".hero-title", {

        y: 40,

        opacity: 0,

        duration: 1

    }, "-=.5")

    .from(".hero-description", {

        y: 35,

        opacity: 0,

        duration: .9

    }, "-=.6")

    .from(".hero-buttons", {

        y: 30,

        opacity: 0,

        duration: .8

    }, "-=.5")

    .from(".floating-card", {

        scale: .8,

        opacity: 0,

        stagger: .15,

        duration: .8,

        ease: "back.out(1.5)"

    }, "-=.4")

    .from(".music-orb", {

        scale: 0,

        rotate: 180,

        duration: .8,

        ease: "back.out(2)"

    }, "-=.5");



    // ==========================================
    // CURSOR GLOW
    // ==========================================

    const hero = document.querySelector(".hero");

    const glow = document.querySelector(".cursor-glow");

    hero.addEventListener("mousemove", (e) => {

        const rect = hero.getBoundingClientRect();

        glow.style.left = `${e.clientX - rect.left}px`;

        glow.style.top = `${e.clientY - rect.top}px`;

    });



    // ==========================================
    // PARTICLES
    // ==========================================

    const particleContainer = document.querySelector(".particle-container");

    for(let i=0;i<40;i++){

        const p=document.createElement("div");

        p.className="particle";

        p.style.left=Math.random()*100+"%";

        p.style.top=Math.random()*100+"%";

        p.style.animationDuration=(6+Math.random()*6)+"s";

        p.style.animationDelay=Math.random()*5+"s";

        particleContainer.appendChild(p);

    }



    // ==========================================
    // IMAGE CLUSTER PARALLAX
    // ==========================================

    const cluster=document.querySelector(".image-cluster");

    hero.addEventListener("mousemove",(e)=>{

        const x=(e.clientX/window.innerWidth-.5);

        const y=(e.clientY/window.innerHeight-.5);

        gsap.to(cluster,{

            x:x*20,

            y:y*20,

            duration:.8,

            ease:"power2.out"

        });

    });



    // ==========================================
    // MUSIC ORB PARALLAX
    // ==========================================

    const orb=document.querySelector(".music-orb");

    hero.addEventListener("mousemove",(e)=>{

        const x=(e.clientX/window.innerWidth-.5);

        const y=(e.clientY/window.innerHeight-.5);

        gsap.to(orb,{

            x:x*12,

            y:y*12,

            duration:.6

        });

    });



    // ==========================================
    // 3D CARD TILT
    // ==========================================

    document.querySelectorAll(".floating-card").forEach(card=>{

        card.addEventListener("mousemove",(e)=>{

            const rect=card.getBoundingClientRect();

            const x=e.clientX-rect.left;

            const y=e.clientY-rect.top;

            const rotateY=((x/rect.width)-.5)*14;

            const rotateX=((y/rect.height)-.5)*-14;

            card.style.transform=

                `perspective(1200px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 scale(1.04)`;

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="";

        });

    });



    // ==========================================
    // BUTTON RIPPLE
    // ==========================================

    document.querySelectorAll(".btn-primary-custom").forEach(btn=>{

        btn.addEventListener("mouseenter",()=>{

            gsap.to(btn,{

                boxShadow:"0 0 35px rgba(147,51,234,.5)",

                duration:.3

            });

        });

        btn.addEventListener("mouseleave",()=>{

            gsap.to(btn,{

                boxShadow:"0 0 0 rgba(0,0,0,0)",

                duration:.3

            });

        });

    });

});



const cards = document.querySelectorAll(".floating-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        cards.forEach(c => {

            if(c !== card){

                c.style.filter = "brightness(.55) blur(2px)";
                c.style.transform += " scale(.96)";

            }

        });

    });

    card.addEventListener("mouseleave", () => {

        cards.forEach(c => {

            c.style.filter = "";
            c.style.transform = "";

        });

    });

});