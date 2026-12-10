import './App.css'
import DraftEditor from "./components/DraftEditor.tsx";
import {useEffect, useState} from "react";

const KEY_MESSAGE_DRAFT = "message-draft"

function loadMessageDraft(): string {
    try {
    const messageDraft: string | null = localStorage.getItem(KEY_MESSAGE_DRAFT)
    return messageDraft ?? ""
    } catch (error) {
        console.error("Error loading message draft:", error)
        return ""
    }
}

function saveMessageDraft(message: string): void {
    try {
    localStorage.setItem(KEY_MESSAGE_DRAFT, message)
    } catch (error) {
        console.error("Error saving message draft:", error)
    }
}

function App() {
    const [message, setMessage] = useState(loadMessageDraft);

    useEffect(() => {
        saveMessageDraft(message)
    }, [message])

    return (
        <>
            <h1 className="editor-title">Message Editor</h1>
            <DraftEditor message={message} setMessage={setMessage}/>
        </>
    )
}

export default App
