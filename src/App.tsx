import { useState } from "react";
import Editor from "./components/editor/editor";

function App() {
    const [content, setContent] = useState("");

    return (
        <div className="max-w-4xl mx-auto py-8">
            <Editor content={content} setContent={setContent} />
        </div>
    );
}

export default App;
