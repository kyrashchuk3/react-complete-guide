const FIELDS = [
  ['initialInvestment', 'Початкова сума'],
  ['annualInvestment', 'Щорічний внесок'],
  ['expectedReturn', 'Очікувана дохідність, %'],
  ['duration', 'Тривалість, років'],
];

export default function UserInput({ userInput, onChange }) {
  return (
    <section id="user-input">
      <div className="input-group">
        {FIELDS.map(([key, label]) => (
          <p key={key}>
            <label htmlFor={key}>{label}</label>
            <input id={key} type="number" required value={userInput[key]} onChange={(e) => onChange(key, e.target.value)} />
          </p>
        ))}
      </div>
    </section>
  );
}
