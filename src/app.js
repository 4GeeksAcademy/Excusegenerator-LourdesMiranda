import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here

let who = ['Ayudante de Santa Claus', 'Milhouse', 'Krusty', 'El abuelo'];
let action = ['vomitó', 'quemó', 'robó', 'se comió'];
let what = ['mi tarea', 'mi móvil', 'el coche', 'mi examen'];
let when = ['anoche', 'recién terminada', 'en el bus', 'de camino'];
let emoji = ['😅', '🫠', '🫢','🫩', '🤮', '👀'];
let background = ['bg-primary', 'bg-warning', 'bg-danger', 'bg-success', 'bg-info'];

const excuxeRandom = (arr) => Math.floor(Math.random() * arr.length);

const generateExcuse = () => { 
  return `${who[excuxeRandom(who)]} ${action[excuxeRandom(action)]} ${what[excuxeRandom(what)]} ${when[excuxeRandom(when)]} ${emoji[excuxeRandom(emoji)]} <br> <b>¡Multiplícate por cero!</b>`
};

const btn = document.querySelector('#btn');
  const excuseText = document.querySelector('.alert')

  btn.addEventListener("click", () => {
  excuseText.innerHTML = generateExcuse();
  excuseText.classList.remove(...background);
  let randomColor = background[excuxeRandom(background)];
  excuseText.classList.add(randomColor);
  });

};
