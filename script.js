window.addEventListener("load", function(){
    const loader = document.getElementById("loader");
    const page = document.querySelector(".page");

    setTimeout(()=>{
        loader.style.opacity = "0";
        setTimeout(()=>{
            loader.style.display = "none";
            page.classList.add("show");
        },500);
    },1000);
});