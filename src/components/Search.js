// import { useState } from "react";

function Search (props) {
    

    function handleSubmit(e) {
        e.preventDefault()
        if(!props.text.trim()) return;
        if (props.edit === null) {
                props.dispatch({
                type: "ADD",
                payload: props.text
            });
        }
        else {
            props.dispatch({
                type: 'EDIT',
                payload: {
                    id: props.edit,
                    text: props.text
                }
            });
            props.editText(null);
        }
        props.setText("");
    }

    return(
        <section className="head">
            <h1>To-Do For You</h1>
            <form className="add-place" onSubmit={handleSubmit}>
                <input className="add-box" type="text" placeholder="New Task" value={props.text} onChange={(e) => props.setText(e.target.value)} ref={props.inputRef} />
                <button type="submit" className="task-edit">{props.edit === null? "Add" : "Edit"}</button>
            </form>
        </section>
    );
}

export default Search;