
function Product( {name,age=0} ) { //agee=0 default prop in case parent didn't passed anything
  return (
    <>
      <h1>My name is {name} and age is {age}</h1> 
    </>
  );
}

export default Product;
