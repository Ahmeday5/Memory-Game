let span = document.querySelector(".control-buttons span");
let controlButtons = document.querySelector(".control-buttons");
let noName = document.querySelector(".name span");
let blockContainer = document.querySelector(".memory-game-blocks")
let tries = document.querySelector('.tries span')
let audio=  document.querySelectorAll('audio');

/*======================= end query ==================================== */

span.onclick = function () {
    let yourName = prompt("What's Your Name");

    if (yourName == null || yourName == "") {
        noName.innerHTML = "Unknown";
    } else {
        noName.innerHTML = yourName;
    }

    controlButtons.style.display = 'none';
}

/*==================== end prompt=============================================*/

let duration = 1500;

let blocks = Array.from(blockContainer.children);
let orderRange = [...Array(blocks.length).keys()];
shuffle(orderRange);

blocks.forEach((block, index) => {
    block.style.order = orderRange[index];

    block.addEventListener('click', function () {
        flipBLock(block);
    })
});

// ============= flip function

function flipBLock(selectedBlock) {
    selectedBlock.classList.add('is-flipped')

    let allFlippedBLock = blocks.filter(flippedBLock => flippedBLock.classList.contains('is-flipped'));

    if (allFlippedBLock.length == 2) {
        stopClicking();

        checkMatchedBlocks(allFlippedBLock[0], allFlippedBLock[1]);
    }
}

//================== stop clicking function
function stopClicking() {
    blockContainer.classList.add('no-clicking');

    setTimeout(() => {

        blockContainer.classList.remove('no-clicking')


    }, duration)
}

//================= check matched function
function checkMatchedBlocks(firstBLock, secondBlock) {
    if (firstBLock.dataset.technology == secondBlock.dataset.technology) {
        firstBLock.classList.remove('is-flipped');
        secondBlock.classList.remove('is-flipped');

        firstBLock.classList.add('has-match');
        secondBlock.classList.add('has-match');

        audio[0].play();

      
    } else {
        tries.innerHTML = parseInt(tries.innerHTML) + 1;

        setTimeout(() => {
            firstBLock.classList.remove('is-flipped');
            secondBlock.classList.remove('is-flipped');

        }, duration)

        audio[1].play();


    }
}

//=========== shuffle function 
function shuffle(array) {
    let current = array.length,
        temp,
        random;

    while (current > 0) {
        random = Math.floor(Math.random() * current);
        current--;

        /* هنا انا هبدا اخد اخر رقم في الاري واحطه في استاش واللوب هتبدا من اخر رقم اللي  هو 19 لاخر رقم اللي هو صفر */

        temp = array[current];

        /* دلوقتي هخلي الرقم اللي طلع دة يساوي رقم عشوائي الميثود اللي عملتها هتطلعه*/

        array[current] = array[random];

        /*دلوقتي هخلي الرقم الرندم بيساوي الرقم اللي جبته من التمب  */

        array[random] = temp;
    }

    return array;
}