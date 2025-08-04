const MonFormulaire = () => {
	return (
		<form className="formulaire-principal">
			<div className="groupe-champ">
				<label htmlFor="email">Email: </label>
				<input id="email" type="email" className="groupe-saisie" 
					autoComplete="email" autoFocus="email" required />
			</div>
			<div className="groupe-champ">
				<label htmlFor="message">Message: </label>
				<textarea id="message" className="zone-texte" rows="4" 
					maxLength="500" spellCheck="true" />
						
			</div>
			<button type="submit" className="bouton-envoi">Envoyer</button>
		</form>
	);
};

export default MonFormulaire;