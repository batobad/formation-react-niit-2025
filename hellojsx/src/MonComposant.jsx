const MonComposant = ({titre, estActif, couleur}) => {
	return(
		<div className={`container $ `}
			style={{backgroundcolor: couleur, padding: '20px', borderRadius: '10px'}}>
			<h2>{titre}</h2>
			<p>Statut: {estActif ? 'actif': 'inactif'}</p>
		</div>
	);
};


export default MonComposant;