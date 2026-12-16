import Navbar from "./components/Navbar";
import ItemList from "./components/ItemList";

function App() {
    const items = ["Laptop", "Wallet", "Phone"];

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