export function HtmlFor() {
  return (
    <div style ={{backgroundColor: 'lightblue'}}>
      <label htmlFor="inputId">Prenume:</label>
      <input id="inputId" type="text" />
      <hr/>
    </div>
  );
}