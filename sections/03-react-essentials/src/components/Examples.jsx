import { useState } from 'react';
import { EXAMPLES } from '../data.js';
import Section from './Section.jsx';
import Tabs from './Tabs.jsx';
import TabButton from './TabButton.jsx';

export default function Examples() {
  const [selectedTopic, setSelectedTopic] = useState();

  let tabContent = <p>Оберіть тему.</p>;
  if (selectedTopic) {
    const { title, description, code } = EXAMPLES[selectedTopic];
    tabContent = (
      <div id="tab-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  return (
    <Section title="Приклади" id="examples">
      <Tabs
        buttons={Object.keys(EXAMPLES).map((key) => (
          <TabButton key={key} isSelected={selectedTopic === key} onClick={() => setSelectedTopic(key)}>
            {EXAMPLES[key].title}
          </TabButton>
        ))}
      >
        {tabContent}
      </Tabs>
    </Section>
  );
}
