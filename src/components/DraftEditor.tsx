
type DraftEditorProps = {
  message: string;
  setMessage: (textMessage:string) => void;
}

export default function DraftEditor({message, setMessage}:DraftEditorProps) {

  return <div className="editor">
      <textarea className="editor-text" value={message} onChange={(e) => setMessage(e.target.value)} />
      <p>Characters: {message.length}</p>
      <button className="clear-draft-button" onClick={() => setMessage("")}>Clear draft</button>
  </div>
}