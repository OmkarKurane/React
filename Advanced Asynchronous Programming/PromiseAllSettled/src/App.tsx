import { useEffect, useState } from "react";
import { getAllData } from "./services/ApiService";

function App() {
    const [products, setProducts] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);
    const [customers, setCustomers] = useState<any[]>([]);

    useEffect(() => {
        async function loadData() {
            const results = await getAllData();

            if (results[0].status === "fulfilled") {
                setProducts(results[0].value);
            }

            if (results[1].status === "fulfilled") {
                setStudents(results[1].value);
            }

            if (results[2].status === "fulfilled") {
                setCustomers(results[2].value);
            }

            results.forEach((result, index) => {
                if (result.status === "rejected") {
                    console.log(`API ${index + 1} Failed:`, result.reason);
                }
            });
        }

        loadData();
    }, []);

    return (
        <div>
            <h1>Promise.allSettled Practical</h1>

            <h2>Products</h2>
            {products.map(p => (
                <p key={p.id}>
                    {p.id} - {p.title} - {p.price}
                </p>
            ))}

            <h2>Students</h2>
            {students.map(s => (
                <p key={s.id}>
                    {s.id} - {s.name} - {s.age} - {s.address}
                </p>
            ))}

            <h2>Customers</h2>
            {customers.map(c => (
                <p key={c.id}>
                    {c.id} - {c.name} - {c.email} - {c.city}
                </p>
            ))}
        </div>
    );
}

export default App;