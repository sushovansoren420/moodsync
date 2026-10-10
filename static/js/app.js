window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".custom-navbar .container");

    if(window.scrollY > 40){

        navbar.style.background = "rgba(10,10,15,.9)";

    }else{

        navbar.style.background = "rgba(18,18,25,.65)";

    }

});