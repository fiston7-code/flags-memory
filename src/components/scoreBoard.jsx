export default function ScoreBoard({ score, bestScore }) {
  return (
    <div className="flex justify-center gap-8 mt-4 mb-2 text-white text-lg">
      <h2>Score : {score}</h2>
      <h2>Meilleur score : {bestScore}</h2>
    </div>
  );
}
