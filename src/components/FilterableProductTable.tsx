import ProductTable from "./ProductTable";
import SearchBar from "./SearchBar";
import type Product from "../Product.ts";
import {useState} from "react";

export default function FilterableProductTable({products}: { products: Product[] }) {
    const [inStockOnly, setInStockOnly] = useState<boolean>(false);
    const [textSearch, setTextSearch] = useState<string>("");

    return (
        <>
            <SearchBar textSearch={textSearch} inStockOnly={inStockOnly} onTextSearchChange={setTextSearch} onInStockOnlyChange={setInStockOnly} />
            <ProductTable products={products} textSearch={textSearch} inStockOnly={inStockOnly} />
        </>
    )
}