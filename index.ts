import { handleCreateProduct, handleDeleteProductByID, handleGetProductByID, handleGetProducts } from "./controllers/productController.js";

const args = process.argv.slice(2);
const method = args[0] || "";
const resource = args[1] || "";
const validArguments: string[] = ["GET", "POST", "PUT", "DELETE"];

async function main() {
    if (!validArguments.includes(method)) {
        console.log("Argumento incorrecto")
        return;
    }
    try {
        switch (method) {
            case "GET": {
                if (resource.includes("/")) {
                    const id = Number(resource.split("/")[1])
                    await handleGetProductByID(id);
                } else {
                    await handleGetProducts();
                }
                break;
            }
            case "POST": {
                const title = args[2] || "";
                const price = Number(args[3]);
                const category = args[4] || "";
                await handleCreateProduct(title, price, category);
                break;
            }
            case "DELETE": {
                const id = Number(resource.split("/")[1]);
                await handleDeleteProductByID(id);
                break;
            }
            default: {
                console.log("Metodo no soportado");
                break;
            }
        }
    } catch (error) {
        console.error("Ocurrio el error: ", error)
    }

}

main();