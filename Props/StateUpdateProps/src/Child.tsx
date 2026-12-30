type ChildProps = {
    onIncrement: () => void;
    onDecrement: () => void;
};

function Child({ onIncrement, onDecrement }: ChildProps) {
    return (
        <div>
            <button onClick={onIncrement}>
                Increment
            </button>

            <button onClick={onDecrement}>
                Decrement
            </button>
        </div>
    );
}

export default Child;