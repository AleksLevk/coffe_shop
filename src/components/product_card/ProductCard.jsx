import './ProductCard.css'


function ProductCard({ image, name, description, price, volume }) {
    return (
        <div className="productCard">
            <img src={image} alt="" />
            <h3 className="productCard__title">{name}</h3>
            <p className='productCard__description'>{description}</p>
            <div className="productCard-text__box">
              <p className='productCard__price'>{price}</p>
              <p className='productCard__volume'>{volume}</p>
            </div>
        </div>
    )
}

export default ProductCard