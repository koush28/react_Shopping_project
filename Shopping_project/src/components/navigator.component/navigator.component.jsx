
function Navigator({ count }) {
    return (
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", border: "1px solid black", padding: "10px", backgroundColor: "lightblue" }}>
            <h1>SHOP  IT</h1>
            <h2>CART: {count}</h2>
        </div>
    )
}
export default Navigator