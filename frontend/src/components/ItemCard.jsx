function ItemCard({ name, type, location }) {
    return (
        <li>
            <h3>{name}</h3>
            <p>Type: {type}</p>
            <p>Location: {location}</p>
        </li>
    );
}

export default ItemCard;