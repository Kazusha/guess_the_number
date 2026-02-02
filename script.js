const nombre = document.getElementById("nom");
const btn = document.getElementById("submit");
const blue = document.getElementById("blue");
const reset = document.getElementById("reset");
let essaie = 0
const max_essaie = 5

let random = Math.floor(Math.random() * 100);
const reussi = document.createElement("p");
const restant = document.createElement("p");
blue.appendChild(reussi);
blue.appendChild(restant);

btn.addEventListener("click", () => {
    if (essaie> max_essaie) return;
    essaie ++;
    if (Number(nombre.value) === random) {
        reussi.textContent = `Vous avez trouvé le nombre ! Il était bien ${random}`;
        btn.disabled = true;
        return;
    } 
    if (Number(nombre.value) > random) {
        reussi.textContent = " Trop grand";
    }
    if (Number(nombre.value) < random) {
        reussi.textContent = " Trop petit";
    }
    if(essaie === max_essaie){
        reussi.textContent = "Le nombre d'essaie est fini le nombre etait" + random;
        return;
    }
     restant.textContent = `Il vous reste ${max_essaie - essaie} essaies  `;
    
});

reset.addEventListener("click", () => {
    random = Math.floor(Math.random() * 100);
    essaie =0;
    nombre.value = "";
    reussi.textContent = "";
    restant.textContent ="";
    btn.disabled = false;
});
