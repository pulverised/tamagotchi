const STORAGE_KEY = "tamagotchiSave";

let pet = {
    hunger: 100,
    happiness: 100,
    health: 100,
    energy: 100,
    lastUpdate: Date.now()
};

function savePet() {
    pet.lastUpdate = Date.now();
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(pet)
    );
}

function loadPet() {

    const saved =
        localStorage.getItem(STORAGE_KEY);

    if(saved){

        pet = JSON.parse(saved);

        applyOfflineDecay();
    }
}

function applyOfflineDecay(){

    const now = Date.now();

    const minutesPassed =
        (now - pet.lastUpdate) / 60000;

    pet.hunger -= minutesPassed * 2;
    pet.happiness -= minutesPassed * 1.5;
    pet.energy -= minutesPassed * 1;
    pet.health -= minutesPassed * 0.5;

    clampStats();
}

function clampStats(){

    pet.hunger =
        Math.max(0, Math.min(100, pet.hunger));

    pet.happiness =
        Math.max(0, Math.min(100, pet.happiness));

    pet.health =
        Math.max(0, Math.min(100, pet.health));

    pet.energy =
        Math.max(0, Math.min(100, pet.energy));
}

function updateUI(){

    hungerBar.style.width =
        pet.hunger + "%";

    happinessBar.style.width =
        pet.happiness + "%";

    healthBar.style.width =
        pet.health + "%";

    energyBar.style.width =
        pet.energy + "%";

    hungerText.textContent =
        Math.round(pet.hunger) + "%";

    happinessText.textContent =
        Math.round(pet.happiness) + "%";

    healthText.textContent =
        Math.round(pet.health) + "%";

    energyText.textContent =
        Math.round(pet.energy) + "%";

    updateMood();

    savePet();
}

function updateMood(){

    const face =
        document.getElementById("petFace");

    const mood =
        document.getElementById("petMood");

    const avg =
        (pet.hunger +
        pet.happiness +
        pet.health +
        pet.energy) / 4;

    if(avg > 80){

        face.textContent = "😄";
        mood.textContent = "Feeling Great";

    } else if(avg > 60){

        face.textContent = "😊";
        mood.textContent = "Happy";

    } else if(avg > 40){

        face.textContent = "😐";
        mood.textContent = "Okay";

    } else if(avg > 20){

        face.textContent = "😟";
        mood.textContent = "Needs Attention";

    } else {

        face.textContent = "😭";
        mood.textContent = "Very Unhappy";

    }
}

document.getElementById("feedBtn")
.addEventListener("click", () => {

    pet.hunger += 20;
    pet.health += 5;

    clampStats();
    updateUI();
});

document.getElementById("playBtn")
.addEventListener("click", () => {

    pet.happiness += 20;
    pet.energy -= 10;
    pet.hunger -= 5;

    clampStats();
    updateUI();
});

document.getElementById("sleepBtn")
.addEventListener("click", () => {

    pet.energy += 30;
    pet.health += 10;

    clampStats();
    updateUI();
});

document.getElementById("healBtn")
.addEventListener("click", () => {

    pet.health += 25;

    clampStats();
    updateUI();
});

document.getElementById("cleanBtn")
.addEventListener("click", () => {

    pet.health += 10;
    pet.happiness += 10;

    clampStats();
    updateUI();
});

function decayStats(){

    pet.hunger -= 1;
    pet.happiness -= 0.5;
    pet.energy -= 0.5;

    if(
        pet.hunger < 20 ||
        pet.energy < 20
    ){
        pet.health -= 1;
    }

    clampStats();
    updateUI();
}

loadPet();
updateUI();

setInterval(
    decayStats,
    30000
);
