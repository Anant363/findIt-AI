import { useState } from "react";
import Navbar from "./components/Navbar";

function App() {
    const [formData, setFormData] = useState({
        itemName: "",
        location: ""
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!formData.itemName.trim() || !formData.location.trim()) {
            alert("Please fill in all fields.");
            return;
        }

        console.log("Submitted report:", formData);

        alert("Report submitted successfully!");
    }

    return (
        <>
            <Navbar
                title="FindIt AI"
                tagline="Lost something? Let's help you find it."
            />

            <h1>Report an Item</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="itemName">Item Name:</label>

                    <input
                        id="itemName"
                        name="itemName"
                        type="text"
                        value={formData.itemName}
                        onChange={handleChange}
                        placeholder="Enter item name"
                        required
                        minLength={2}
                        maxLength={100}
                    />
                </div>

                <div>
                    <label htmlFor="location">Location:</label>

                    <input
                        id="location"
                        name="location"
                        type="text"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Enter location"
                        required
                        minLength={2}
                        maxLength={200}
                    />
                </div>

                <button type="submit">Submit Report</button>
            </form>
        </>
    );
}

export default App;