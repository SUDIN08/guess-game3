const squareElem = document.querySelector('.js-square');
const circleElem = document.querySelector('.js-circle');
const scoreElem = document.querySelector('.js-score');
const resultElem = document.querySelector('.js-result');
const choiceElem = document.querySelector('.js-choice');
const highestElem = document.querySelector('.js-highest');
const continueElem = document.querySelector('.js-continue');
const txtElem = document.querySelector('.js-txt');
const resetElem = document.querySelector('.js-reset');
let continuee = 'yes';
let score = 0;
let length = 0;
let highestScore = JSON.parse(localStorage.getItem('highest'));
highestElem.innerHTML = `your highest: ${highestScore}`;

function text() {
  if (score === 0) {
    txtElem.innerHTML = 'Red or Blue?';
  }else if (score === 1) {
    txtElem.innerHTML = 'One correct... can you get another?'
  }else if (score === 2) {
    txtElem.innerHTML = 'Splendid - not a problem!'
  }else if (score === 3) {
    txtElem.innerHTML = 'Yay, 3 in a row...'
  }else if (score === 4) {
    txtElem.innerHTML = 'Crazy - 4 correct guesses?!'
  }else if (score === 5) {
    txtElem.innerHTML = 'Amazing!'
  }else if (score === 1) {
    txtElem.innerHTML = 'Seriously - No more!!!'
  }
}

function randomNum() {
  let randomNum = Math.random();
  let result;
  if (randomNum < 1/2) {
    result = 'circle'
  }else {
    result = 'square'
  }
  return result;
}

resetElem.addEventListener('click', () => {
  highestScore = 0;
  localStorage.setItem('highest', JSON.stringify(highestScore));
  highestElem.innerHTML = `your highest: ${highestScore}`;
});

continueElem.addEventListener('click', () => {
  continuee = 'yes';
});

squareElem.addEventListener('click', () => {
  if (continuee === 'yes') {
    randomNum();
  if (randomNum() === 'square') {
    resultElem.innerHTML = 'correct';
    score ++;
  }else {
    resultElem.innerHTML = 'false';
    score = 0;
  }
  setHighest();
  highestElem.innerHTML = `your highest: ${highestScore}`;
  scoreElem.innerHTML = score;
  if (resultElem.innerHTML === 'correct') {
    if (length > 7) {
      choiceElem.innerHTML = '';
      length = 0;
    }
    choiceElem.innerHTML += '<img src="download (1).jpg" class="square-opt">';
    length++;
  }else {
    choiceElem.innerHTML = '';
    length = 0;
  }
  continuee = 'no';
  }
})

circleElem.addEventListener('click', () => {
  if (continuee === 'yes') {
    randomNum();
  if (randomNum() === 'square') {
    resultElem.innerHTML = 'false';
    score = 0;
  }else {
    resultElem.innerHTML = 'correct';
    score++;
  }
  setHighest();
  highestElem.innerHTML = `your highest: ${highestScore}`;
  scoreElem.innerHTML = score;
  if (resultElem.innerHTML === 'correct') {
    if (length > 7) {
      choiceElem.innerHTML = '';
      length = 0;
    }
    choiceElem.innerHTML += '<img src="download.jpg" class="circle-opt">';
    length++;
  }else {
    choiceElem.innerHTML = '';
    length = 0;
  }
  continuee = 'no';
  }
})

function setHighest() {
  if (score > highestScore) {
    highestScore = score;
    localStorage.setItem('highest', JSON.stringify(highestScore))
  }
}