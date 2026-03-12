
import './App.css'
import ToDo from './Todo';

function App() {
    const time = 50;

  return (
    <>
      <h1>React Core Concepts</h1>
      <ToDo
        task="Create a simple webpage"
        isDone={true}
        time={time}></ToDo>
      
      <ToDo task="Learn React" isDone={false} ></ToDo>
      <ToDo task="Revise JS" isDone={true} time='100'></ToDo> 

      {/* <Salami occ='Eid ul fitr' amount= '5000'></Salami>
      <Player name='Tamim' runs='5500'></Player>
      <Player name='Mushfiq' runs='5000'></Player>
      <Developer name="Shadhin"  tech="Python"></Developer>
      <Developer name="Ashik" tech="Javascript"></Developer>
      <Person></Person>
      <Student></Student>
       */}
    </>
  );
}

function Salami({occ, amount}) {
  return (
    <div
      style={{
        border: '5px solid teal',
        borderRadius: '20px',
        backgroundColor: 'goldenrod',
        padding: '20px',
        margin: '20px',
      }}
    >
      <h2>Salami for : {occ} </h2>
      <h2>Amount : {amount}</h2>
    </div>
  );
}

// const props = { "name": "Tamim","runs": "5500"} 
// const { name, runs } = { "name": "Tamim", "runs": "5500" }  // destructuring

function Player({name,runs}) {
  // console.log(props)
  return (
    <div className='style'>
      <h2>Name: {name} </h2>
      <h3>Runs: {runs} </h3>
    </div>
  )
}


function Developer(props) {
  return (
    <div
      style={{
        border: '5px solid teal',
        borderRadius: '20px',
        backgroundColor: 'goldenrod',
        padding: '20px',
        marginTop: '20px',
      }}
    >
      <h2>Developer: {props.name} </h2>
      <h3>Technology: {props.tech}</h3>
    </div>
  );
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
