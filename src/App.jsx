import { useState, useEffect } from 'react';
import EditorPane from './EditorPane';
import PreviewPane from './PreviewPane';
import './App.css';

function App() {
  const [markdownText, setMarkdownText] = useState(() => {
    const savedText = localStorage.getItem('my-markdown-notes');
    return (
      savedText ||
      '# Hello, React!\n\nType some **Markdown** on the left to see it rendered on the right.'
    );
  });

  useEffect(() => {
    localStorage.setItem('my-markdown-notes', markdownText);
  }, [markdownText]);

  const handleTextChange = (event) => {
    setMarkdownText(event.target.value);
  };

  const insertMarkdown = (syntax) => {
    setMarkdownText((prevText) => prevText + syntax);
  };

  const clearText = () => {
    setMarkdownText('');
  };

  const characterCount = markdownText.length;
  const wordCount = markdownText
    .trim()
    .split(/\s+/)
    .filter((word) => word !== '').length;

  return (
    <div className="editor-container">
      <EditorPane
        markdownText={markdownText}
        onTextChange={handleTextChange}
        onInsertMarkdown={insertMarkdown}
        onClear={clearText}
        wordCount={wordCount}
        characterCount={characterCount}
      />

      <PreviewPane markdownText={markdownText} />
    </div>
  );
}

export default App;