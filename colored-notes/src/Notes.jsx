import React, { useState } from "react";
import { TiDelete } from "react-icons/ti";
import "./notes.css";
const Notes = () => {
  const [Input, setInput] = useState("");
  const [Notes, setNotes] = useState([]);
  const [Color, setColor] = useState("#d74141");

  function Addtext() {
    const obj = { id: Date.now(), text: Input, bgcolor: Color };
    setNotes([...Notes, obj]);
    setInput("");
    console.log(obj);
  }
  function Delete(idtoDelete) {
    setNotes(
      Notes.filter((obj) => {
        return obj.id !== idtoDelete;
      }),
    );
  }

  return (
    <>
      <div className="right-side">
        <textarea
          name=""
          onChange={(e) => setInput(e.target.value)}
          value={Input}
          placeholder="Enter Notes ..."
        ></textarea>
        <button onClick={Addtext}>Add color</button>
        <input
          type="color"
          value={Color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>

      <div className="left-side">
        <h2>Notes</h2>
        {Notes.map((obj) => {
          return (
            <div key={obj.id} style={{ backgroundColor: obj.bgcolor }}>
              {obj.text} <TiDelete onClick={() => Delete(obj.id)} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Notes;
