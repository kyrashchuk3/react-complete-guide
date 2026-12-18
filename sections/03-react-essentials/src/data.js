export const CORE_CONCEPTS = [
  { title: 'Компоненти', description: 'Основні будівельні блоки UI — поєднують розмітку, стилі й логіку.' },
  { title: 'JSX', description: 'Повертає (потенційно динамічну) HTML-подібну розмітку, яку React рендерить.' },
  { title: 'Props', description: 'Роблять компоненти конфігурованими й придатними до повторного використання.' },
  { title: 'State', description: 'Дані, керовані React; їх зміна спричиняє повторний рендер компонента.' },
];

export const EXAMPLES = {
  components: {
    title: 'Компоненти',
    description: 'Компоненти — це функції, що повертають JSX.',
    code: `function Welcome() {
  return <h1>Привіт, світе!</h1>;
}`,
  },
  jsx: {
    title: 'JSX',
    description: 'JSX дозволяє описувати UI декларативно й вставляти значення через {}.',
    code: `<div>
  <h1>Ласкаво просимо, {userName}</h1>
  <p>Час вивчати React!</p>
</div>`,
  },
  props: {
    title: 'Props',
    description: 'Компоненти приймають дані ззовні через props.',
    code: `function Welcome(props) {
  return <h1>Привіт, {props.name}</h1>;
}`,
  },
  state: {
    title: 'State',
    description: 'useState зберігає дані, зміна яких оновлює UI.',
    code: `function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`,
  },
};
