//Esta parte no tiene uso, no es necesario ver los detslles de los items

import { ItemT } from "@/types/types";
import "./styles.css";

const ItemDetail = ({ item }: { item: ItemT }) => {
    return (
        <div className="ItemDetailContainer">
            <img src={item.image} alt={item.name} />
            <div className="ItemDetailInfo">
                <h1>{item.name}</h1>
            </div>
        </div>
    );
};

export default ItemDetail;