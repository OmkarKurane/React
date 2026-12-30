import Button from "./Button";

function App() {
  const saveData = () => {
    alert("Data Saved");
  }

  const deleteData = () => {
    alert("Data Deleted");
  };

  return (
    <>
      <div>
        <Button label="Save" onClick={saveData} />
        <Button label="Delete" onClick={deleteData} />
      </div>
    </>
  );
}

export default App;