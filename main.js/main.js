const countDisplay = document.getElementById
    ('count');
const increaseButton = document.getElementById
    ('increase');
const decreaseButton = document.getElementById
    ('decrease');
const resetButton = document.getElementById
    ('reset');

increaseButton.addEventListener('click',
    increaseCount);

decreaseButton.addEventListener('click',
    decreaseCount);
resetButton.addEventListener('click',
    resetCount);

let count = 0;

function updatedDisplay() {
    countDisplay.textContent = count;
}
function increaseCount() {
    count++;
    updatedDisplay();
}
function decreaseCount() {
    if (count > 0) {
        count--;
    }
    updatedDisplay();
}
function resetCount() {
    count = 0;
    updatedDisplay();
}