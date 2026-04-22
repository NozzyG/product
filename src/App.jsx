import SneakerCard from "./SneakerCard"
import sneakerData from './data/Sneaker';
import style from './AppStyle.module.scss'
import '@fontsource/inter';


function App() {
  return (
    <>
      <div className={style.bg}>
        <p className={style.p}>Products</p>
        <div className={style.container}>
          {
            sneakerData.map((sneaker) => (
              <SneakerCard
                key={sneaker.id}
                img={sneaker.img}
                title={sneaker.title}
                text={sneaker.text}
                price={sneaker.price}
                variant={sneaker.variant}
                btn={sneaker.btn}
              />
            ))
          }
        </div>
      </div>
    </>
  )
}

export default App