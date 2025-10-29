import React from 'react';

const defaultGuess = (
  <p className="guess">
    <span className="cell"></span>
    <span className="cell"></span>
    <span className="cell"></span>
    <span className="cell"></span>
    <span className="cell"></span>
  </p>
);

function Guess({ guess }) {
  console.log({guess})
  return guess ? 
    guess.split('').map(letter => <span className="cell">{letter}</span>) :
    defaultGuess
}

export default Guess;
