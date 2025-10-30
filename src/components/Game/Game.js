import React from 'react';

import { sample, range } from '../../utils';
import { checkGuess } from '../../game-helpers'
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants'
import Guess from '../Guess';
import GuessInput from '../GuessInput';
import Banner from '../Banner/Banner';

// Pick a random word on every pageload.
const answer = sample(WORDS);
const defaultState = range(NUM_OF_GUESSES_ALLOWED).map(x => ({ id: x, value: '' }));

function Game() {
  const [numOfGuessesMade, setNumOfGuessesMade] = React.useState(0);
  const [guesses, setGuesses] = React.useState(defaultState);
  const [gameOver, setGameOver] = React.useState(false);
  const [won, setWon] = React.useState(false);

  function handleInputChange(newGuess) {
    if (!newGuess.length) {
      window.alert('No value in input');
    }

    const nextGuesses = [...guesses]
    nextGuesses[numOfGuessesMade] = { id: crypto.randomUUID(), value: newGuess };
    const nextNumOfGuessesMade = numOfGuessesMade + 1
    setGuesses(nextGuesses);
    setNumOfGuessesMade(nextNumOfGuessesMade);

    if (newGuess === answer) {
      setGameOver(true);
      setWon(true);
    } else if (nextNumOfGuessesMade >= NUM_OF_GUESSES_ALLOWED) {
      setGameOver(true);
      setWon(false);
    }
  }

  return <>
    {(gameOver) && <Banner theme={won ? 'happy' : 'sad'} numGuesses={numOfGuessesMade} answer={answer} />}
    <div className="guess-results">
      {guesses.map(guess => {
        const validatedGuess = checkGuess(guess.value, answer)
        return <Guess key={guess.id} guess={validatedGuess} />
      })}
    </div>  
    <GuessInput handleChange={handleInputChange} disabled={gameOver} />
  </>;
}

export default Game;
