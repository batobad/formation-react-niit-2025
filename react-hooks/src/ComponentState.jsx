function ComponentState(){
	//L'état de l'objet
	let prenom = "Fatou";
	let nom = "Ndiaye";
	let telephone = "77 568 97 45";

	return(
		<div>
			<h1>Voici l'état du composant parent</h1>
      		<p>Bonjour {prenom} {nom}. Télephone: {telephone}</p>
		</div>
	);
}

export default ComponentState;