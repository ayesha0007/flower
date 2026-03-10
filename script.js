let day = 1;
let flower = document.getElementById('flower');
let character = document.getElementById('character');

function updateFlower(){
    let scale = 0.5 + day*0.15;
    flower.style.transform = `scale(${scale})`;
    // Change petal color by day
    let petal = flower.querySelector('.petal');
    if(day < 4) petal.style.background = 'green';
    else if(day < 6) petal.style.background = 'yellow';
    else petal.style.background = 'orange';
    document.getElementById('storyText').innerText = `Day ${day}: Flower grow holo!`;
    // Add sway effect on flower
    flower.classList.add('sway');
}

// Character movement
document.addEventListener('keydown', function(e){
    let left = parseInt(character.style.left);
    if(e.key === 'ArrowRight') character.style.left = (left + 10) + 'px';
    if(e.key === 'ArrowLeft') character.style.left = (left - 10) + 'px';
});

// Daily growth click
document.getElementById('storyBox').addEventListener('click', function(){
    day++;
    if(day>7) day=7;
    updateFlower();
});

// Water button click
document.getElementById('waterBtn').addEventListener('click', function(){
    day++;
    if(day>7) day=7;
    updateFlower();

    // Hand wave
    let rightHand = character.querySelector('.hand.right');
    rightHand.style.transform = 'rotate(-45deg)';
    setTimeout(()=>{ rightHand.style.transform = 'rotate(0deg)'; },500);

    // Water drop animation
    let water = document.createElement('div');
    water.classList.add('waterDrop');
    let charLeft = parseInt(character.style.left);
    water.style.left = (charLeft+15)+'px';
    water.style.bottom = '120px';
    document.getElementById('game').appendChild(water);

    let pos = 120;
    let interval = setInterval(()=>{
        pos -=5;
        water.style.bottom = pos+'px';
        if(pos<60){
            clearInterval(interval);
            water.remove();
        }
    },30);
});