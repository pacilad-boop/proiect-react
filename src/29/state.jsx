import { useState } from 'react'
export function State() {
    const [value, setValue] = useState({
        count: 0
    })
    function handleClick() {
        setValue({ count: value.count + 1 });
    }
    return(
        <div>
            <hr/>
            <button onClick={handleClick}>Clicked:  {value.count}</button>
        </div>
        
    );
}