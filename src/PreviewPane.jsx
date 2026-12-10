import Markdown from 'react-markdown';

function PreviewPane({ markdownText }) {
  return (
    <div className="pane preview">
      <h2>Live Preview</h2>
      <Markdown>{markdownText}</Markdown>
    </div>
  );
}

export default PreviewPane;