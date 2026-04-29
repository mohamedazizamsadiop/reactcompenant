import product from "./product";

function Image (){
    return (<img src= {product.Image}  alt={product.Name} width="200" className="card-img-top"/>)
}

export default Image;