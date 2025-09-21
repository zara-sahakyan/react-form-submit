import './Form.css';
function Form({handlerSubmit}) {
  return (
    <form className="Form" onSubmit={handlerSubmit}>
      <input type="text" placeholder="first name" />
      <input type="text" placeholder="last name" />
      <input type="text" placeholder="age" />
      <input type="text" placeholder="address" />
      <button type="submit" className="submit-btn">Submit</button>
    </form>
  );
}

export default Form;
