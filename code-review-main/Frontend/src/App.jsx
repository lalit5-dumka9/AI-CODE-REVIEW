import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css"; // Or another theme
import "./App.css";

export default function App() {
  const [code, setCode] = useState("// Write your code here...");
  const [review, setReview] = useState("No review yet.");

  const handleReviewClick = async () => {
    try {
      const res = await fetch("/ai/get-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      setReview(data.review || "No review received.");
    } catch (err) {
      setReview("Error fetching review: " + err.message);
    }
  };

  return (
    <main>
      <div className="left">
        <Editor
          height="100%"
          width="100%"
          theme="vs-dark"
          language="javascript"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            fontSize: 16,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            automaticLayout: true,
          }}
        />
        <div className="review" onClick={handleReviewClick}>
          Review
        </div>
      </div>

      <div className="right">
        <h2>AI Review</h2>
        <div className="review-output">
          <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
            {review}
          </ReactMarkdown>
        </div>
      </div>
    </main>
  );
} 