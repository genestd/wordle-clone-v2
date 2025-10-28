import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);

  function handleInputChange(newGuess) {
    if (!newGuess.length) {
      window.alert('No value in input');
    }

    const nextGuesses = [...guesses, { id: crypto.randomUUID(), value: newGuess }];
    setGuesses(nextGuesses);
  }

  return <>
    <div className="guess-results">
      {guesses.map(guess => {
        return <p key={guess.id} className="guess">{guess.value}</p>
      })}
    </div>
    <GuessInput handleChange={handleInputChange}/>
  </>;
}

export default Game;
