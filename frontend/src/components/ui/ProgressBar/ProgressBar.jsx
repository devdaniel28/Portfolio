const styles = require('./ProgressBar.module.css')

export function ProgressBar({valuebar}) {
    const valueBar = valuebar
    const Percentage = `${valueBar}%`

    return (
        <span className={styles.progress}>
            <p>{Percentage}</p>
                <progress value={valueBar} max={100}></progress>
        </span> 
    )
}