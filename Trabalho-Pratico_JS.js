const container = document.getElementById("speakers-container");
const setaAnterior = document.getElementById("seta-anterior");
const setaProximo = document.getElementById("seta-proximo");

setaProximo.addEventListener("click", function() {
    let limite = container.scrollWidth - container.clientWidth;

    if(container.scrollLeft >= limite -5) {
        container.scrollTo({
        left: 0,
        behavior: "smooth"
    });
   } else {
    container.scrollBy({
        left: 292,
        behavior: "smooth"
    });
   }
});

setaAnterior.addEventListener("click", function(){
    let limite = container.scrollWidth - container.clientWidth;

    if(container.scrollLeft <= 5){
        container.scrollTo({
            left: limite,
            behavior: "smooth"
        });
    } else {
        container.scrollBy({
            left: -292,
            behavior: "smooth"
        });
    }
});