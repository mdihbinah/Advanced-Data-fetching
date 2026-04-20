const getProducts = async () =>{
    const res = await fetch('http://localhost:5000/products', {next: {revalidate: 10}})
    return res.json();
}

const ProductsPage = async() => {
    const products = await getProducts()
    return (
        <div>
            <h1>Products:{products.length}</h1>
            <div className="">
                {
                    products.map((product, index) => <div key={index} className="border border-accent p-3 m-2">
                <h1>Product Name:{product.name}</h1>
            </div>)
                }
            </div>
        </div>
    );
};

export default ProductsPage;