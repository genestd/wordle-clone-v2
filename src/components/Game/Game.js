import React from 'react';

import { sample, range } from '../../utils';
import { checkGuess } from '../../game-helpers'
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants'
import Guess from '../Guess';
import GuessInput from '../GuessInput';

// Pick a random word on every pageload.
const answer = sample(WORDS);
const defaultState = range(NUM_OF_GUESSES_ALLOWED).map(x => ({ id: x, value: '' }))
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [numOfGuessesMade, setNumOfGuessesMade] = React.useState(0);
  const [guesses, setGuesses] = React.useState(defaultState);

  function handleInputChange(newGuess) {
    if (!newGuess.length) {
      window.alert('No value in input');
    }

    const nextGuesses = [...guesses]
    nextGuesses[numOfGuessesMade] = { id: crypto.randomUUID(), value: newGuess };

    setGuesses(nextGuesses);
    setNumOfGuessesMade(numOfGuessesMade + 1);
  }

  return <>
    <div className="guess-results">
      {guesses.map(guess => {
        const validatedGuess = checkGuess(guess.value, answer)
        return <Guess key={guess.id} guess={validatedGuess} />
      })}
    </div>
    <GuessInput handleChange={handleInputChange}/>
  </>;
}

export default Game;
