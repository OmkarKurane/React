type GreetingProps = {
    name?: string;
};

function Greeting({ name ="Guest"}: GreetingProps) {
    return <h2>Hello{name}</h2>
}
export default Greeting;
