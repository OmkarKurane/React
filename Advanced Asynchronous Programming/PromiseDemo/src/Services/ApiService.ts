const productAPI = "http://localhost:5233/api/Product";
const studentAPI = "http://localhost:5192/api/Student";
const customerAPI = "http://localhost:5096/api/Customer";

export async function getAllData() {
    try {
        const [products, students, customers] = await Promise.all([
            fetch(productAPI).then(res => res.json()),
            fetch(studentAPI).then(res => res.json()),
            fetch(customerAPI).then(res => res.json())
        ]);

        console.log("Products:", products);
        console.log("Students:", students);
        console.log("Customers:", customers);
    }
    catch (error) {
        console.log("API Error:", error);
    }
}