import Link from "next/link";
import { ItemT } from "@/types/types";
import "./styles.css";

const ItemCard = ({ item }: { item: ItemT }) => {
    return (
        <Link href={`/character/${item.id}`} className="ItemCardLink">
            <div className="ItemCard">
                <img src={item.image} alt={item.name} />
                <div className="ItemCardInfo">
                    <h2>{item.name}</h2>
                    <p>{item.status}</p>
                    <p>{item.gender}</p>
                </div>
            </div>
        </Link>
    );
};

export default ItemCard;
