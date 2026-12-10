import {useState} from "react";

type DraftEditorProps = {
    message: string;
    setMessage: (textMessage: string) => void;
}

export default function DraftEditor({message, setMessage}: DraftEditorProps) {
    const [isPreviewVisible, setPreviewVisible] = useState(false);

    return <div className="editor">
        <textarea className="editor-text" value={message} onChange={(e) => setMessage(e.target.value)}/>
        <p>Characters: {message.length}</p>
        <button className="clear-draft-button" onClick={() => setMessage("")}>Clear draft</button>
        <button className="preview-button" onClick={() => setPreviewVisible((prev) => !prev)}>
            {isPreviewVisible ? "Hide preview" : "Show preview"}</button>
        {isPreviewVisible && <div>
            <p className="preview">Preview:</p>
            <p className="preview-text">{message}</p>
        </div>}
    </div>
}