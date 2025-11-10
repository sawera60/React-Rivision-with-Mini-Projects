/* Why we need map()?
 Imagine you have a list of items (like names, products, or tasks).
 Instead of writing <h2> for each one manually, React lets us loop through the list and render them dynamically.
    map() = best way to render lists in React.
*/

import "./App.css";
function App() {
  const names = ["sidra", "shoaib", "sawera"]; //list of names which is an array
  const products = [  //list of products in form of object
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 },
  ]; 
  return (
    <>
      {/* using map and displaying/rendering names list below */}

      {names.map((item,index) => (
         <h2>{index} - {item}</h2>
      ))}

      {/* using map and displaying/rendering list of product items in an object below */}
      {products.map((product) => (
        <div key={product.id}>   
          <h2> Name: {product.name} </h2>
          <p> Price: {product.price}</p>
        </div>
      ))}
    </>
  );
}

export default App;
