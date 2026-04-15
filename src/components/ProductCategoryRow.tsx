import type {JSX} from "react";

export default function ProductCategoryRow({category} : { category: string }): JSX.Element {
    return (
        <tr>
            <td colSpan={2} className="product-category">{category}</td>
        </tr>
    )
}