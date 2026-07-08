import { FaTrash } from "react-icons/fa";
import {useState} from "react"
export default function ProductCard({
  product,addCart, deleteCartItem
}) 

{
  const [ ttl, setTotal]= useState(0);

    const totalprod= ()=>{
      setTotal(ttl + 1)
    }

  return (
    <div className="product-card" onClick={totalprod}>
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <h3>{product.name} <span>{ttl} </span></h3>
        <p className="category">{product.category}
          
        </p>
        <p className="price">{product.price} dh</p>

        <div className="product-btns">
          <button
            className="btn-add"
            onClick={()=>addCart(product)  }
          >
            Add to Cart
          </button>

          <button className="btn-delete"
            onClick={() => deleteCartItem(product.id)}
          >
            <FaTrash />
          </button> 
            

        </div>
      </div>
    </div>
  );
}