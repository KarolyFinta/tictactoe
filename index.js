 const gombok = document.querySelectorAll(".palyaGomb");
 const ujJatek = document.querySelector(".ujJatek");
 const jatekosJelzes = document.querySelector(".jatekosJelzes");
console.log(gombok)


let palya = ["_","_","_",
            "_","_","_",
            "_","_","_",];
let lepes = 0;

 for (let i = 0; i < gombok.length; i++) {
    gombok[i].addEventListener("click", kattintas);
 }

ujJatek.addEventListener("click",torles);
function torles(){
    palya = ["_","_","_",
            "_","_","_",
            "_","_","_",];

    lepes = 0;
    for (let index = 0; index < gombok.length; index++) {
        gombok[index].textContent="";

    }
    jatekosJelzes.textContent="X játékos következik"
    
};


function kattintas(event){
    console.log(event.target)
    let gombIndex = event.target.id;
    
    if ((lepes % 2) == 0){
        jatekosJelzes.textContent="O játékos következik"
        palya[gombIndex] = "X"
        console.log(palya)
        event.target.textContent="X"
        lepes++
        for (let index = 0; index < 3; index++) {
            if(palya[gombIndex]== "X") {
                
            }
            
        }
    }
    else {
        jatekosJelzes.textContent="X játékos következik"
        palya[gombIndex] = "O"
        console.log(palya)
        event.target.textContent="O"
        lepes++
    }
    
};

