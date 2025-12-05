import { useState } from "react";

function Counter ({title, start, isVisible}) {

    let [count, setCount] = useState(start);

    function counter () {
        return setCount(count + 1);
    }

    
    return (
        
            <div>{
            isVisible === true ?
                <div>
                {title}
            <br/>
            <button onClick={() => counter()}>count: {count}</button>
            </div> : <div>
    
            </div>
}

        
            
        </div>
    )
}

export default Counter;