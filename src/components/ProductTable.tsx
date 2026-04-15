import type {JSX} from "react/jsx-runtime";
import type Product from "../Product.ts";

import ProductRow from "./ProductRow.tsx";
import ProductCategoryRow from "./ProductCategoryRow.tsx";

interface ProductTableProps {
    textSearch: string;
    inStockOnly: boolean;
    products: Product[]
}

export default function ProductTable({products, textSearch, inStockOnly}: ProductTableProps): JSX.Element {
    const rows = products.flatMap((product, index, arr) =>
        filterProducts(product, textSearch, inStockOnly)
            ? renderRow(arr[index - 1], product)
            : []
    );

    return (
        <table>
            <thead>
            <tr>
                <th>Name</th>
                <th>Price</th>
            </tr>
            </thead>
            <tbody>
            {
                rows
            }
            </tbody>
        </table>
    )
}

function filterProducts(product: Product, textSearch: string, inStockOnly: boolean): boolean {
    if (inStockOnly && !product.stocked) {
        return false;
    }

    return !textSearch || product.name.toLowerCase().includes(textSearch.toLowerCase());
}

function renderRow(previousProduct: Product|undefined, product: Product): JSX.Element[] {
    const rows: JSX.Element[] = [];

    if (product.category !== previousProduct?.category) {
        rows.push(<ProductCategoryRow key={product.category} category={product.category}/>);
    }

    rows.push(<ProductRow key={product.name} price={product.price} name={product.name} stocked={product.stocked}/>);

    return rows;
}
