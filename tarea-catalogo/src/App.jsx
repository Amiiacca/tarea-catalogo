import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import './App.css';

function App() {
  return (
    <div className="page">
      <Header businessName="Infusión Lunar" isOpen={true} />
      <main className="catalog">
        <ProductCard name="Tres leches" price={90} inStock={true} />
        <ProductCard name="Tiramisú" price={110} inStock={true} />
        <ProductCard name="Cheesecake" price={105} inStock={true} />
        <ProductCard name="Espresso" price={55} inStock={true} />
        <ProductCard name="Capuchino" price={75} inStock={true} />
        <ProductCard name="Chocolate caliente" price={70} inStock={true} />
        <ProductCard name="Limonada" price={50} inStock={true} />
        <ProductCard name="Agua de Jamaica" price={40} inStock={true} />
        <ProductCard name="Jugo de Naranja" price={45} inStock={false} />
        <ProductCard name="Frappe" price={95} inStock={true} />
        <ProductCard name="Pie de limón" price={100} inStock={false} />
      </main>
    </div>
  );
}

export default App;
