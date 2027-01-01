import { useEffect, useState } from "react";

const productAPI = "http://localhost:5233/api/Product";
const studentAPI = "http://localhost:5192/api/Student";
const customerAPI = "http://localhost:5096/api/Customer";

function App() {
    const [products, setProducts] = useState([]);
    const [students, setStudents] = useState([]);
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        async function getAllData() {
            try {
                const [productData, studentData, customerData] = await Promise.all([
                    fetch(productAPI).then(res => res.json()),
                    fetch(studentAPI).then(res => res.json()),
                    fetch(customerAPI).then(res => res.json())
                ]);

                setProducts(productData);
                setStudents(studentData);
                setCustomers(customerData);
            }
            catch (error) {
                console.log("API Error:", error);
            }
        }

        getAllData();
    }, []);

    return (
        <div>
            <h1>Promise.all Practical</h1>

            <h2>Products</h2>
            {products.map((p: any) => (
                <p key={p.id}>
                    {p.id} - {p.title} - {p.price}
                </p>
            ))}

            <h2>Students</h2>
            {students.map((s: any) => (
                <p key={s.id}>
                    {s.id} - {s.name} - {s.age} - {s.address}
                </p>
            ))}

            <h2>Customers</h2>
            {customers.map((c: any) => (
                <p key={c.id}>
                    {c.id} - {c.name} - {c.email} - {c.city}
                </p>
            ))}
        </div>
    );
}

export default App;