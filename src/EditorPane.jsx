function EditorPane({
  markdownText,
  onTextChange,
  onInsertMarkdown,
  onClear,
  wordCount,
  characterCount,
}) {
  return (
    <div className="pane">
      <h2>Markdown Input</h2>

      <div className="toolbar">
        <button onClick={() => onInsertMarkdown('\n# Heading')}>Heading</button>
        <button onClick={() => onInsertMarkdown(' **bold text**')}>Bold</button>
        <button onClick={() => onInsertMarkdown(' *italic text*')}>Italic</button>
        <button onClick={() => onInsertMarkdown('\n- List item')}>List</button>
        <button className="clear-btn" onClick={onClear}>
          Clear
        </button>
      </div>

      <textarea
        value={markdownText}
        onChange={onTextChange}
        placeholder="Write your markdown here..."
      />

      <div className="stats-bar">
        <span>Words: {wordCount}</span>
        <span>Auto-saved to browser</span>
        <span>Characters: {characterCount}</span>
      </div>
    </div>
  );
}

export default EditorPane;