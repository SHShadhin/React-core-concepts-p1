
import './App.css'

function App() {

  return (
    <>
      
      <h1>React Core Concepts</h1>
      <Person></Person>
      <Student></Student>
    </>
  )
}


function Person() {
  const name = 'Shadhin'
  const age = 27;
  const personStyle = {
    color: 'green',
    fontSize: '50px',
  }
  return (
    <div>
      <h3 style={personStyle}>
        My name is {name}. I am {age} years old.
      </h3>
      <Sports></Sports>
    </div>
  );
}

function Student() {
  return (
    <div className='style'>
      <h2>Name: Shahin</h2>
      <h2>Class: xi</h2>
    </div>
  )
}

function Sports() {
  return (
    <div>
      <h2>Player List</h2>
      <ol>
        <li>Shadhin</li>
        <li>Mahim</li>
        <li>Nahin</li>
        <li>Ashik</li>
      </ol>
    </div>
  )
}
export default App
