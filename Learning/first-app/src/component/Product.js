import './Product.css';

function Product(){
    return (
        <div className="product">
            <img className='product-img' src="./product/caphoco.webp" alt="cap hoco"/>
            <p><b>Ten san pham</b></p>
            <p>Mo ta san pham</p>
            <p>Gia ban: 30000k</p>
            <button className='product-button'>Them gio hang</button>
            <button className='product-button'>Mua ngay</button>
        </div>
    );
}

export default Product;