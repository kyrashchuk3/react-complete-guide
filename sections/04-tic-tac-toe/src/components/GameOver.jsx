export default function GameOver({ winner, onRestart }) {
  return (
    <div id="game-over">
      <h2>Гру завершено!</h2>
      {winner ? <p>Переміг {winner}!</p> : <p>Нічия!</p>}
      <p><button onClick={onRestart}>Зіграти ще</button></p>
    </div>
  );
}
