import React from 'react';

function GuessInput({ handleChange, disabled }) {
  const [newGuess, setNewGuess] = React.useState('');

  function handleInputChange(event) {
    const regex = /^[A-Za-z]+$/;
    const valid = regex.test(event.target.value)
    
    if (valid || event.target.value.length === 0) {
      setNewGuess(event.target.value.toUpperCase());
    }
  }

  return <>
    <form className="guess-input-wrapper" onSubmit={event => {
      event.preventDefault();
      if (newGuess.length === 5) {
        handleChange(newGuess);
        setNewGuess('');
      }
    }}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        value={newGuess}
        maxLength={5}
        onChange={handleInputChange}
        disabled={disabled}
      />
    </form>
  </>;
}

export default GuessInput;
