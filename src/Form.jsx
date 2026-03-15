import { useRef, useEffect } from "react";

function Form({ onSubmit }) {

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  });

  function handleClick() {
    onSubmit(inputRef.current.value);
  }

  return (
    <>
      <input ref={inputRef} />

      <button type="button" onClick={handleClick}>
        Submit
      </button>
    </>
  );
}

export default Form;