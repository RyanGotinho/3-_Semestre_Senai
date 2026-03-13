import Game from "./Game";

const App = () => {
  console.log('App component rendered');
  return (
    <div style={{backgroundColor: 'red', color: 'white', minHeight: '100vh'}}>
      <h1>App</h1>
      <Game />
    </div>
  )
}

export default App;