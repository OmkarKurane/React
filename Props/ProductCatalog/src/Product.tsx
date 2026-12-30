import type { Product } from "./types";

type ProductCardProps = {
    product: Product;
    onAddToCart: (id: number) => void;
};

function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <div>
            <h2>{product.name}</h2>
            <h4>Price: {product.price}</h4>

            <button onClick={() => onAddToCart(product.id)}>
                Add to Cart
            </button>
        </div>
    );
}

export default ProductCard;