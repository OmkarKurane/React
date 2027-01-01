const studentAPI = "http://localhost:5192/api/Student";
const customerAPI = "http://localhost:5096/api/Customer";

export async function getFirstData() {

    const result = await Promise.race([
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
        })
    ]);

    return result;
}