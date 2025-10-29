import React from 'react';

const defaultGuess = (
  <>
    <span className="cell"></span>
    <span className="cell"></span>
    <span className="cell"></span>
    <span className="cell"></span>
    <span className="cell"></span>
  </>
);

function Guess({ guess }) {
  return (
    <p className="guess">
      {guess ? guess.map(position => (
        <span key={position.id} className={`cell ${position.status}`}>{position.letter}</span>
      )) :
    defaultGuess}
    </p>
  )    
}

export default Guess;
