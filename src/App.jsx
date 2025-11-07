import { useEffect, useState } from "react";
import { fetchFlags } from "./api";
import CardGrid from "./components/cardGrid";
import ScoreBoard from "./components/scoreBoard";

export default function App() {
  const [flags, setFlags] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedFlags, setClickedFlags] = useState(new Set());

  useEffect(() => {
    async function loadFlags() {
      const data = await fetchFlags();
      setFlags(data.slice(0, 12)); // on garde 12 drapeaux pour le test
    }
    loadFlags();
  }, []);



  function handleFlagClick(name) {
  if (clickedFlags.has(name)) {
    // déjà cliqué → reset score
    setScore(0);
    setClickedFlags(new Set());
  } else {
    // nouveau drapeau → incrémente score
    const newScore = score + 1;
    setScore(newScore);
    setBestScore(Math.max(bestScore, newScore));

    // ajoute le drapeau cliqué à l'ensemble
    const newClicked = new Set(clickedFlags);
    newClicked.add(name);
    setClickedFlags(newClicked);
  }

  // mélange les drapeaux
  setFlags(shuffleFlags(flags));
}


function shuffleFlags(array) {
  const shuffled = array.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

  return (
    
    <div className="min-h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold text-center pt-8">Jeu de Mémoire des Drapeaux</h1>
       <ScoreBoard score={score} bestScore={bestScore} />
     
<div className="flex items-center justify-center " >
     
      <CardGrid flags={flags} handleFlagClick={handleFlagClick} />
</div>
<p className="text-center text-gray-400 mt-8 mb-4">Cliquez sur un drapeau pour commencer. Ne cliquez pas deux fois sur le même drapeau !</p>
<p className="text-center text-gray-600 text-sm mb-4">Drapeaux fournis par <a href="https://restcountries.com/" className="underline">REST Countries</a></p>
<p className="text-center text-gray-300 text-sm mb-8">Développé par fiston-code</p>

    </div>
  );
}
