import { useState } from "react";
import Child from "./Child";

function Parent() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    return (
        <div>
            <h1>Count: {count}</h1>

            <Child
                onIncrement={increment}
                onDecrement={decrement}
            />
        </div>
    );
}

export default Parent;