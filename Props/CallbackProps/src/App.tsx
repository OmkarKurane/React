import Button from "./Button";


function App() {
  const handleClick = () => {
    alert("Button Clicked in Child");
  };

  return (
    <>
    <div>
      <h1>Parent Component</h1>
      <Button onClick={handleClick}/>
    </div>
    </>
  );

}

export default App;
