import './App.css'
import HelloJSX from './HelloJSX'
import MonFormulaire from './MonFormulaire'
import MonComposant from './MonComposant'

function App() {

  return (
      <>
        <HelloJSX />
        
        <MonFormulaire />
        
        <MonComposant
          titre="Mon premier élément" 
          estActif={true} 
          couleur="#e6ffe6"/>

        <MonComposant
          titre="Mon deuxième élément" 
          estActif={false} 
          couleur="#ffe6e6"/>

      </>
  )
}

export default App
