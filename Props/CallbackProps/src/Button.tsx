type ButtonProps={
    onClick:()=>void;
};

function Button({onClick}:ButtonProps)
{
    return(
        <button onClick={onClick}>Click Me</button>
    );
}
export default Button;