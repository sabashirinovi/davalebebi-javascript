let game = document.getElementById('game');
let message = document.getElementById('message');

let items = [
    '🐶','🦁','🐭','🐮','🐵','🐱','🐷','🐺',
    '🐶','🦁','🐭','🐮','🐵','🐱','🐷','🐺'
];

let score = 0;
let finished = false;
let firstBox = null;
let secondBox = null;
let moves = 0;
let locked = false;
let timer;


const sounds ={
'🐶': 'dog',
'🦁': 'lion',
'🐭': 'mouse',
'🐮': 'cow',
'🐵': 'monkey',
'🐱': 'cat',
'🐺': 'wolf',
'🐷': 'pig'

};


function playSound(item){
    const audio = new Audio(`./sounds/${sounds[item]}.mp3`);
    audio.play();
};



function startGame(){
    clearTimeout(timer);

    game.innerHTML = '';
    score = 0;
    finished = false;
    message.textContent = '';

    firstBox = null;
    secondBox = null;
    moves = 0;
    locked = false;

    items.sort(() => Math.random() - 0.5);

    items.forEach(function(item){
        let box = document.createElement('div');
        box.textContent = '?';
        box.className = 'box';

        box.onclick = function(){
            if(finished || locked || box.textContent !== "?"){
                return;
            }

            box.textContent = item;
            playSound(item);

            if(firstBox === null){
                firstBox = box;
            }else{
                secondBox = box;
                moves++;
                locked = true;

                if(firstBox.textContent === secondBox.textContent){
                    score++;

                    if(score === items.length / 2){
                        finished = true;
                        message.textContent = "🎉 გილოცავ, შენ მოიგე! ქულები: " + score + " | სვლები: " + moves;
                        console.log()
                    }

                    firstBox = null;
                    secondBox = null;
                    locked = false;

                }else{
                    timer = setTimeout(function(){
                        firstBox.textContent = '?';
                        secondBox.textContent = '?';

                        firstBox = null;
                        secondBox = null;
                        locked = false;
                    }, 1000);
                }
            }
        };

        game.appendChild(box);
    });
}
   

    
