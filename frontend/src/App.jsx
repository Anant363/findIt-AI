import { useState } from "react";
import Navbar from "./components/Navbar";

function App() {
    const [itemName, setItemName] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        console.log("Submitted item:", itemName);
    }

    return (
        <>
            <Navbar
                title="FindIt AI"
                tagline="Lost something? Let's help you find it."
            />

            <h1>Report an Item</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="itemName">Item Name:</label>

                <input
                    id="itemName"
                    type="text"
                    value={itemName}
                    onChange={(event) => setItemName(event.target.value)}
                    placeholder="Enter item name"
                />

                <button type="submit">Submit Report</button>
            </form>
        </>
    );
}

export default App;