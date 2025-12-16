
import { useState } from 'react';
import './App.css'
import { addQuiz, deleteQuiz, type Quiz } from './quiz-model'

const hardCodedQuizzes: Quiz[] = [
    {
      name: 'Quiz 1'
      , showDelete: false
      , color: "black"
    }
    , {
      name: 'Quiz 2'
      , showDelete: false
      , color: "black"
    }
  ];

const App = () => {
  // React hooks...
  const [quizzes, setQuizzes] = useState(hardCodedQuizzes);
  const [newQuizName, setNewQuizName] = useState("");

  // Calculated state...
  const title = `Real React SPA(${quizzes.length})`;

  return (
    <div style={{ marginLeft: '40px', padding: '20px', backgroundColor: "silver"}}>
      <h1>
        {
          title
        }
      </h1>
      <ul>
        {
          quizzes.map(
            q => (
              <li 
              key={
                q.name
              }
                style={
                  { 
                    color: q.color
                  }
                }
              >
                { q.name }
                {
                  q.showDelete && (
                    <button
                      style={
                        {
                          marginLeft: "20px"
                        }
                      }
                      onClick={
                        () => setQuizzes(
                          deleteQuiz(
                            quizzes
                            , q
                          )
                        )
                      }
                    >
                      Delete
                    </button>
                  )
                }
              </li>
            )
          )
        }
      </ul>
      <button
        onClick={
          () => setQuizzes(
            addQuiz(
              quizzes
              , "Funny Quiz"
            )
          )
        }
      >
        Add Funny Quiz
      </button>
      <div
        style={
          {
            marginTop: 20
            , backgroundColor: "skyblue"
            , padding: 10
          }
        }
      >
        <input 
          type="text" 
          value={
            newQuizName
          }
          onChange={
            (e) => setNewQuizName(
              e.target.value
            )
          }
        />
        <button
          onClick={() => {
            setQuizzes(
              addQuiz(
                quizzes
                , newQuizName
              )
            );

            setNewQuizName(
              ""
            )
          }}
          disabled={
            newQuizName.length === 0
          }
        >
          Add
        </button>
      </div>
    </div>
  )
}

export default App
