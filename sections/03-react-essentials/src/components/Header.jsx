const descriptions = ['Фундаментальні', 'Ключові', 'Основні'];

function genRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  const description = descriptions[genRandomInt(descriptions.length - 1)];
  return (
    <header>
      <h1>React Essentials</h1>
      <p>{description} концепції React, які знадобляться майже в кожному застосунку!</p>
    </header>
  );
}
