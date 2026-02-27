import { useState } from 'react';
import './App.css';

function App() {
  const [userQuestion, setUserQuestion] = useState('');
  const [magicAnswer, setMagicAnswer] = useState('');

  const askQuestion = async () => {
    if (!userQuestion.trim()) {
      alert("Please type a question!");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userQuestion })
      });

      const data = await response.json();
      setMagicAnswer(data.answer);

    } catch (error) {
      console.error("Error fetching answer:", error);
      setMagicAnswer("Oops! Something went wrong.");
    }
  };

  return (
    <div className="page">
      <h1 className='title'>Q&A</h1>

      <input
        className='input'
        type="text"
        value={userQuestion}
        onChange={(e) => setUserQuestion(e.target.value)}
        placeholder="Ask me anything..."
      />

      <button className="btn" onClick={askQuestion}>Ask</button>

      {magicAnswer && (
        <div className="answer">
          <p>{magicAnswer}</p>
        </div>
      )}
    </div>
  );
}

export default App;