import './App.css'
import Salutation from './Salutation'
import ComponentState from './ComponentState'
import Compteur from './Compteur'


function App() {


  return (
    <div>
      <ComponentState />
      <Salutation nom="Alice" age={25} />
      <Salutation nom="Bob" age={30} />
      <Compteur />
    </div>
  )
}

export default App;
