import ItemCard from "./ItemCard";

function ItemList({ items }) {
    return (
        <>
            <h2>Recently Reported Items</h2>

            {items.length > 0 ? (
                <ul>
                    {items.map((item) => (
                        <ItemCard
                            key={item.id}
                            name={item.name}
                            type={item.type}
                            location={item.location}
                        />
                    ))}
                </ul>
            ) : (
                <p>No reports found. Try a different search.</p>
            )}
        </>
    );
}

export default ItemList;