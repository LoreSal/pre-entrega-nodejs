import chalk from "chalk";

console.log(chalk.cyan("================================="));
console.log(chalk.cyan.bold("📦 FakeStore CLI"));
console.log(chalk.cyan("================================="));

console.log();
console.log(chalk.yellow.bold("Starting program..."));
console.log();

const API_URL = "https://fakestoreapi.com";
const validMethods = ["GET", "POST", "PUT", "DELETE"];
const cliArgs = process.argv.slice(2);

console.log("Arguments: ", cliArgs);

const [method, endpoint, title, price, category] = cliArgs;

console.log("Method: ", method);
console.log("Endpoint: ", endpoint);

if (!validMethods.includes(method)) {
  console.error(
    "Invalid method. Please use one of the following: GET, POST, PUT, DELETE",
  );
  process.exit(1);
}
async function main() {
    if (method === "GET" && endpoint === "products") {
        
        const response = await fetch(`${API_URL}/products`);

        const data = await response.json();

        console.log();
        console.log(chalk.blue.bold("📦 All products:"));
        console.log();
        console.table(
             data.map(product => ({
                id: product.id,
                title: product.title.slice(0,30) + "...",
                price: product.price,
                category: product.category
             }))
       );
    }


    if (method === "GET" && endpoint.includes("/")) {

        const [resource, productId] = endpoint.split("/");

        const response = await fetch(`${API_URL}/${resource}/${productId}`);

        const data = await response.json();

        console.log();
        console.log(chalk.blue.bold("📄 Product Information"));
        console.log();

        console.table([
         {
            id: data.id,
            title: data.title.slice(0,30) + "...",
            price: data.price,
            category: data.category
          }
        ]);
    }

    if (method === "POST" && endpoint === "products") {

        const newProduct = {
          title,
          price,
          category
        };

        const response = await fetch(`${API_URL}/products`, {
          method: "POST",

          headers: {
                   "Content-Type": "application/json",
          },

          body: JSON.stringify(newProduct),
        });

        const data = await response.json();

        console.log();
        console.log(chalk.hex("#ff66c4").bold("✅ Product created successfully"));
        console.log();
        
        console.table([
        {
          id: data.id,
          title: data.title.slice(0,30) + "...",
          price: data.price,
          category: data.category
        }
        ]);
    }

    if (method === "DELETE" && endpoint.includes("/")) {

        const [resource, productId] = endpoint.split("/");

        const response = await fetch(`${API_URL}/${resource}/${productId}`, {
          method: "DELETE",
        });

        const data = await response.json();

        console.log();
        console.log(chalk.red.bold("🗑️ Product deleted successfully"));
        console.log();

        console.table([
          {
            id: data.id,
            title: data.title.slice(0,30) + "...",
            price: data.price,
            category: data.category
          }
        ]);
    }
}

main();
