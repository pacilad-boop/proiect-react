export function Click() {
    function handleClick() {
        console.log('Button was clicked!');
    }
    return (
        <button onClick={handleClick}>Apasa</button>
    ) 
}