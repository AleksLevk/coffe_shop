import './App.css'
import Button from './components/button/Button'
import Header from './components/header/Header'
import ProductCard from './components/product_card/ProductCard'
import Title from './components/title/title'

function App() {

  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <div className="container">
          <div className="delicious">
            <div className="delicious-content_left">
              <img src="images/delicious/left.png" alt="" />
            </div>
            <div className="delicious-content_right">
              <Title text="We make" greenText="delicious" />
              <p className="delisious-right__text">Only in 2021 we have made more than 100,000 orders for you, your loved ones, all of you, and in 2022 we are ready to destroy the market</p>
              <div className="delicious-right_img">
                <Button text="Cooking Process" />
              </div>
            </div>
          </div>
          <div className="products">
            <div className="products-text_block">
              <Title text="New Our" greenText="Products" />
              <p className="products-text__description">Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount!  Starbucks coffee and don't forget about the discount!</p>
              
            </div>
            <ProductCard
                image="images/productCard/1.png"
                name="Cappuccino"
                description="Our cafe will serve you quickly"
                price="7,45$"
                volume="330 ml"
              />
          </div>
        </div>
      </main>
    </>
  )
}

export default App
