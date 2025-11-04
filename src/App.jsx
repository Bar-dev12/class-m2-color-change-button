import { useEffect } from 'react';
import './App.css';

export default function App() {
  useEffect(() => {
    let projetTitleContent = 'Color change exercise';
    let projetPragraph = "L'objectif est de créer un programme qui change la couleur du div en dessous quand on clique sur un bouton.";

    const getParagraph = document.querySelector('#Paragraph');
    const buttonFirst = document.querySelector('#FirstColor');
    const buttonSecond = document.querySelector('#SecondColor');
    const buttonInitialColor = document.querySelector('#InitialColor');
    const divColorChange = document.querySelector('#ColorChange');

    document.querySelector('#Title').textContent = projetTitleContent;
    getParagraph.textContent = projetPragraph;
    getParagraph.classList.add('paragraph');

    buttonFirst.addEventListener('click', () => {
      divColorChange.classList.remove('backgroungSecondColor');
      divColorChange.classList.add('backgroungFirstColor');
    });

    buttonSecond.addEventListener('click', () => {
      divColorChange.classList.remove('backgroungFirstColor');
      divColorChange.classList.add('backgroungSecondColor');
    });

    buttonInitialColor.addEventListener('click', () => {
      divColorChange.classList.remove('backgroungFirstColor');
      divColorChange.classList.remove('backgroungSecondColor');
    });
  }, []);

  return (
    <div style={{ padding: '1.5rem' }}>
      <h1 id="Title"></h1>
      <p id="Paragraph"></p>

      <div className="ColorBox">
        <a href="#" id="FirstColor">Couleur rouge</a>
        <a href="#" id="SecondColor">Couleur verte</a>
        <a href="#" id="InitialColor">Couleur initiale</a>
      </div>

      <div id="ColorChange"></div>
    </div>
  );
}
