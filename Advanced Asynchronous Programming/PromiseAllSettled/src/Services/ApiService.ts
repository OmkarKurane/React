const productAPI = "http://localhost:5233/api/Product";
const studentAPI = "http://localhost:5192/api/Student";
const customerAPI = "http://localhost:5096/api/Customer";

export async function getAllData() {
    const results = await Promise.allSettled([
        fetch(productAPI).then(res => {
            if (!res.ok) throw new Error("Product API Failed");
            return res.json();
        }),

        fetch(studentAPI).then(res => {
            if (!res.ok) throw new Error("Student API Failed");
            return res.json();
        }),

        fetch(customerAPI).then(res => {
            if (!res.ok) throw new Error("Customer API Failed");
            return res.json();
        })
    ]);

    return results;
}