'use strict';
const lojtari1 = document.querySelector('.lojtari--aktiv');
const lojtari2 = document.querySelector('.lojtari--tjeter ')
const piket_1 = document.getElementById('piket--0');
const piket_2 = document.getElementById('piket--1');
const diceEl = document.querySelector('.dice');
const piket1 = document.getElementById('aktual--0');
const piket2 = document.getElementById('aktual--1');

let playing = true;
console.log(piket_1)
const btn_e_re = document.querySelector('.btn_e_re');
const btn_hedh = document.querySelector('.btn--hedh_zarin');
const btn_mba = document.querySelector('.btn--mba');
const scores = [0, 0];
let piketaktuale = 0;
let aktivlojtari = 0;

const ndrroLojtarin = function () {
  document.getElementById(`aktual--${aktivlojtari}`).textContent = 0;
  aktivlojtari = aktivlojtari === 0 ? 1 : 0;
  piketaktuale = 0;
  lojtari1.classList.toggle('lojtari--aktiv');
  lojtari2.classList.toggle('lojtari--aktiv');
}
//Funksioni i hedhjes se zarit
btn_hedh.addEventListener('click', function () {
  if (playing) {
    //1.Hedhim nje zar rastesisht
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice, diceEl);
    //2.Shfaqim zarin
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;
    //3.Kontrollojme nese ka rene 1 zari:nese po e nderrojme lojtarin
    if (dice !== 1) {
      piketaktuale = piketaktuale + dice;
      document.getElementById(`aktual--${aktivlojtari}`).textContent = piketaktuale;
    } else {
      ndrroLojtarin();
    }
  }

});
btn_mba.addEventListener('click', function () {
  if (playing) {
    //1.Shtojme piket aktuale ne piket e lojtarit aktiv
    scores[aktivlojtari] += piketaktuale;
    document.getElementById(`piket--${aktivlojtari}`).textContent = scores[aktivlojtari];
    //2.Kontollojme nese piket e lojtarit jane >=30
    if (scores[aktivlojtari] >= 30) {
      //3.Nese po mbaro lojen
      playing = false;
      diceEl.classList.add('hidden');
      document.querySelector(`.lojtari--${aktivlojtari}`).classList.add('lojtari--fitues ');
      document.querySelector(`.lojtari--${aktivlojtari}`).classList.remove('lojtari--aktiv');
    } else {
      //Nese jo,kalo tek lojtari tjeter
      ndrroLojtarin();
    }
  }
})
btn_e_re.addEventListener('click', function () {
  piket_1.textContent = 0;
  piket1.textContent = 0;
  piket_2.textContent = 0;
  piket2.textContent = 0;
  scores.textContent = [0, 0];
  piketaktuale.textContent = 0;
  aktivlojtari.textContent = 0;

})


