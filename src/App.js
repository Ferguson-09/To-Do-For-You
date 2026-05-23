import Search from "./components/Search";
import Task from "./components/Task";
import { useReducer, useRef, useState } from "react";

function reducer (state, action) {
      switch(action.type) {
          case "ADD":
            return [
              ...state,
              {
                id: Date.now(),
                date: new Date().toLocaleString(),
                text: action.payload,
                done: false
              }
            ];
            case "EDIT":
              return state.map(task =>
                task.id === action.payload.id? 
                { ...task, text: action.payload.text, 
                  date: new Date().toLocaleString()
                }
                : task 
              );
              case "DELETE":
                return state.filter(task =>
                    task.id !== action.payload
                );
            default:
              return state
        }
  }

function App() {

  const inputRef = useRef(null);
  function focusInput() {
        inputRef.current.focus();
    }
  
  const [tasks, dispatch] = useReducer(reducer, [
        {id: 1, date: new Date().toLocaleString(),text: 'Do laundry'},
        {id: 2, date: new Date().toLocaleString(), text: 'Wash Car'}
    ])

    const [edit, editText] = useState(null);

    const [text, setText] = useState('');    

  return (
   <>
    <div className="container">
      <Search dispatch={dispatch} edit={edit} editText={editText} setText={setText} text={text} focusInput={focusInput} inputRef={inputRef} />
      <div className="tasks">
      {tasks.map(task => (
          <Task
          key ={task.id}
          task={task}
          dispatch={dispatch}
          setText={setText}
          editText={editText}
          focusInput={focusInput}
          />
        ))}
      </div>
    </div>
   </>
  );
}

export default App;
