export function Input() {
    function handleChange(event) {
        console.log('Input value changed:', event.target.value);
    }
    return (
        <div>
            <input type="text" onChange ={handleChange} placeholder="Introdu textul aici" />
        </div>
    )
}