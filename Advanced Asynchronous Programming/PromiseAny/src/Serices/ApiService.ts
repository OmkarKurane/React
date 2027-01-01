const studentAPI = "http://localhost:5192/api/Student";
const customerAPI = "http://localhost:5096/api/Customer";
const productAPI = "http://localhost:5233/api/Product";

export async function getFirstData() {

    const result = await Promise.any([
        fetch(studentAPI).then(async response => {
            if (!response.ok) {
                throw new Error("Student API Failed");
            }

            return {
                apiName: "Student API",
                data: await response.json()
            };
        }),

        fetch(customerAPI).then(async response => {
            if (!response.ok) {
                throw new Error("Customer API Failed");
            }

            return {
                apiName: "Customer API",
                data: await response.json()
            };
        }),

        fetch(productAPI).then(async response => {
            if (!response.ok) {
                throw new Error("Product API Failed");
            }
            return {
                apiName: "Product API",
                data: await response.json()
            };
        })
    ]);

    return result;
}