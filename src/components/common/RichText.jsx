// Affiche **mot clé** sous forme de texte surligné
function RichText({ children }) {
  return children.split('**').map((part, i) =>
    i % 2 === 1 ? <mark key={i} className="marker">{part}</mark> : part
  );
}

export default RichText;
