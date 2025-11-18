import { useState } from 'react';

export default function FeedbackForm() {
  // const [name, setName] = useState('');
  let setName = ''
  function handleClick() {
    setName = prompt('What is your name?')
    
    alert(`Hello, ${setName}!`);
  }

  return (
    <button onClick={handleClick}>
      Greet
    </button>
  );
}
