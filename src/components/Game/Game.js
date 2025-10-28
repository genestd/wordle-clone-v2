import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function handleInputChange(newGuess) {
  if (!newGuess.length) {
    window.alert('No value in input');
  }
  console.log(newGuess)
}

function Game() {
  const [answer, setAnswer] = React.useState('');
  return <>
    <GuessInput handleChange={handleInputChange}/>
  </>;
}

export default Game;
