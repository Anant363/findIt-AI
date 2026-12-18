import { useState } from "react";
import Navbar from "./components/Navbar";
import ItemList from "./components/ItemList";

function App() {
    const [search, setSearch] = useState("");

    const items = [
        { id: "101", name: "Laptop", type: "Lost", location: "Delhi" },
        { id: "102", name: "Wallet", type: "Found", location: "Mumbai" },
        { id: "103", name: "Phone", type: "Lost", location: "Bangalore" }
    ];

    const filteredItems = items.filter((item)=>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Navbar
                title="FindIt AI"
                tagline="Lost something? Let's help you find it."
            />

            <h1>Welcome to FindIt AI</h1>

            <input
                type="text"
                placeholder="Search for an item..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <ItemList items={filteredItems} />
        </>
    );
}

export default App;