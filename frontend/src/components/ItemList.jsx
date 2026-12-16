function ItemList({ items }) {
    return (
        <>
            <h2>Recently Reported Items</h2>

            <ul>
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </>
    );
}

export default ItemList;