import _ from 'underscore';


// Esta función crea un nuevo deck

/**
 * Esta funcion crea un nuevo Deck
 * @param {array<String>} tiposDeCartas Ejemplos :  ["C", "D", "H", "S"]
 * @param {array<String} tiposEspeciales Ejemplo:  ["A", "J", "Q", "K"]
 * @returns {array} regresa un nuevo deck de cartas
 */
export const crearDeck = (tiposDeCartas,tiposEspeciales) => {

 if(!tiposDeCartas || tiposDeCartas.length ===0 ) throw new Error('Tipos de cartas es Obligatoria como un arreglo de string');
 if(!tiposEspeciales || tiposEspeciales.length ===0 ) throw new Error('Tipos Especiales es Obligatoria como un arreglo de string');

  let deck = [];

  for (let i = 2; i <= 10; i++) {
    for (let tipo of tiposDeCartas) {
      deck.push(i + tipo);
    }
  }

  for (let tipo of tiposDeCartas) {
    for (let esp of tiposEspeciales) {
      deck.push(esp + tipo);
    }
  }
  // console.log( deck );
  deck = _.shuffle(deck);
  console.log(deck);
  return deck;
};