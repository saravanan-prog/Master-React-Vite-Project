
import styles from './home.page.module.css'

export default function HomePage(){

    console.log("styles====>",styles)

    return(
        <>
            <div>
                <h1 className = {styles.title}> Home Page </h1>
                <a href="#" className= {styles.link}>Go next</a>
                <span id={styles.spanId}> Home component </span>
            </div>
        
        </>
    )
}