export default function Log({ turns }) {
  return (
    <ol id="log">
      {turns.map(({ square, player }) => (
        <li key={`${square.row}${square.col}`}>
          {player} обрав клітинку {square.row},{square.col}
        </li>
      ))}
    </ol>
  );
}
