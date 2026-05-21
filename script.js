//dark mode

const modeBtn=document.getElementById("modeBtn");

modeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
    
    if(document.body.classList.contains("dark-mode")){
        modeBtn.innerHTML="☀︎";
        localStorage.setItem("theme","dark");
    }else{
        modeBtn.innerHTML="🌙";
        localStorage.setItem("theme","light");
    }
});


//menu button

const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});