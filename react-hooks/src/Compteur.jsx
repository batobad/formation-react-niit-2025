/*
* Création du composant Compteur avec l'utisation du hook useState
*/
import { useState } from 'react'


function Compteur(){
	const [compte, setCompte] = useState(0);
	const disabled = false;

	const incrementer = () => {
		setCompte(compte + 1);
	};

	const decrementer = () => {
		compte == 0 ? !disabled : setCompte(compte - 1) ;
	};

	return(
		<div>
			<p>Compteur: {compte}</p>
			<button onClick={incrementer}>+</button>
			<button onClick={decrementer}>-</button>
		</div>
	)

}

export default Compteur;