import {useState} from 'react';
import "./App.css"

const App = () => {

  const [ inputValue, setInputValue ] = useState<string>("");
  const [ displayValue, setDisplayValue] = useState<string>("");

  const handleClick = () => {
    setDisplayValue(inputValue)
    setInputValue("")
  }

  const handleDelete = () => {
    setDisplayValue("")
  }


  return (
      <div className='input'>
        <input
        className='input_box'
        type='input'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder='Type something...'
      />

      <button 
         className='input_submit'
         onClick={handleClick}
      >Go</button>
     
       <div className="display">
        {displayValue}
        <button className='delete' onClick={handleDelete}>Delete</button>
       </div>
      </div>

  )
}

export default App;