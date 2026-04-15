import type {JSX} from "react";

interface ProductRowProps {
    price: string,
    stocked: boolean,
    name: string,
}

export default function ProductRow({ price, stocked, name }: ProductRowProps): JSX.Element {
    return (
        <tr key={'row-' + name} className={stocked ? undefined : "not-available"}>
            <td>{name}</td>
            <td>{price}</td>
        </tr>
    )
}