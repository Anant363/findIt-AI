import Navbar from "./components/Navbar";
import ItemList from "./components/ItemList";

function App() {
    const items = [
        {
            id: "101",
            name: "Laptop",
            type: "Lost",
            location: "Delhi"
        },
        {
            id: "102",
            name: "Wallet",
            type: "Found",
            location: "Mumbai"
        },
        {
            id: "103",
            name: "Phone",
            type: "Lost",
            location: "Bangalore"
        }
    ];

    return (
        <>
            <Navbar
                title="FindIt AI"
                tagline="Lost something? Let's help you find it."
            />

            <h1>Welcome to FindIt AI</h1>

            <ItemList items={items} />
        </>
    );
}

export default App;