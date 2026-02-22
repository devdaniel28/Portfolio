const styles = require('./Contact.module.css')
const date = new Date
const currentDate = date.getFullYear()

import LinkButton from '@/components/ui/LinkButton/LinkButton'

export default function Contact() {
    return (
        <footer className={styles.contact}>
          <h2>Que tal conversarmos?</h2>
            <p>Estou sempre disponivel para novas ideias é projetos.</p>
            <nav>
                <LinkButton link='mailto:dvcdaniel.contato@gmail.com' text='dvcdaniel.contato@gmail.com'>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z"/></svg>
                  </LinkButton>
                  <LinkButton link='https://www.linkedin.com/in/lucas-daniel-dam%C3%A1sio-niza-074478267/' text='Likedin'>
                    <img src="/likedin.svg" alt="Logo lidekin" />
                  </LinkButton>
                  <LinkButton link='https://github.com/devdaniel28' text='GitHub'>
                    <img src="/githubsvg.svg" alt="Logo do GitHub" />
                  </LinkButton>
            </nav>
        
            <p>&copy; {currentDate} dvcDaniel. Todos os direitos reservados.</p>
        </footer>
    )
}