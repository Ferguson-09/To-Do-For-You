import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare as edit} from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck as done } from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck as undone} from '@fortawesome/free-regular-svg-icons';
import { faTrash as trash } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";




// function nameChange () {
//     dispatch({
//         type: 'EDIT',
//         payload
//     })
// }



function Task (props) {
    const [finished, setFinish] = useState(false)
    
    return(
        <section className="task-sec">
            <div className={`task ${finished? "done" : "tbd"}`}>
                <p className="name">{props.task.text}</p>
                <div className="functions">
                    <p>{props.task.date}</p>
                    <div className="icons">
                        <FontAwesomeIcon icon={edit} onClick={() => {props.editText(props.task.id); 
                            props.setText(props.task.text); 
                            props.focusInput(); 
                            }}/>
                        <FontAwesomeIcon icon={finished? done : undone} onClick={() => setFinish(!finished)}/>
                        <FontAwesomeIcon icon={trash} onClick={() => props.dispatch({ type: "DELETE", payload: props.task.id})} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Task;