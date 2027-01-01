import { useEffect, useState } from "react";
import { getFirstData } from "./Serices/ApiService";
import "./App.css";

function App() {

    const [data, setData] = useState<any>(null);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadData() {

            try {

                const result = await getFirstData();

                setData(result);

                console.log("First Successful API Response:", result);

            }
            catch (error) {

                console.log("API Error:", error);
                setError("All APIs Failed");

            }
        }

        loadData();

    }, []);

    return (
        <div className="container">

            <h1>Promise.any() Practical</h1>

            {data && (
                <>
                    <h2>Winner API: {data.apiName}</h2>

                    <h3>API Response</h3>

                    <pre>{JSON.stringify(data.data, null, 2)}</pre>
                </>
            )}

            {error && <h3>{error}</h3>}

        </div>
    );
}

export default App;