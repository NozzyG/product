import Button from './ui/Button';
import style from './AppStyle.module.scss'

function SneakerCard({ img, title, price, text, variant, btn }) {
    return (
        <>
            <div className={`${style.sneakercard} ${style[variant]}`}>
                <img src={img} alt="" />
                <p className={style.title}>{title}</p>
                <p className={style.price}>{price}</p>
                <p className={style.text}>{text}</p>
                <Button textBtn='Add to cart' btn={btn} />
            </div>
        </>
    )
}

export default SneakerCard