import Image from "next/image";

//! Components
import LinkButton from "@/components/ui/LinkButton/LinkButton";
import Projetos from "@/components/ui/Projetos/Projetos";
import { ReactSvg } from "@/components/Svg/ReactSvg/ReactSvg";
import { JavaScriptSvg } from "@/components/Svg/JavaScriptSvg/JavaScriptSvg";
import { CssSvg } from "@/components/Svg/CssSvg/CssSvg";
import { HtmlSvg } from "@/components/Svg/HtmlSvg/HtmlSvg";
import { ProgressBar } from "@/components/ui/ProgressBar/ProgressBar";

const date = new Date
const currentDate = date.getFullYear()


export default function Home() {
  return (
    <>
      <section id='topresent'>
        <Image src='/profile.png' alt='Foto de Perfil' width={180} height={180} id='img_about'/>
        <h2>Olá, Eu sou o Daniel</h2>
          <p>Programador Full Stack apaixonado por criar soluções inovadoras e úteis, sempre com o melhor custo-benefício. Especializado em React, Next e tegnologias modernas</p>
        
        <aside>
          <LinkButton link='mailto:dvcdaniel.contato@gmail.com' text='Entre em contato'>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z"/></svg>
          </LinkButton>
            <LinkButton link='#projects' text='Ver projetos'>
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-240v-480 520-40Zm0 80q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640v200h-80v-200H447l-80-80H160v480h200v80H160ZM584-56 440-200l144-144 56 57-87 87 87 87-56 57Zm192 0-56-57 87-87-87-87 56-57 144 144L776-56Z"/></svg>
            </LinkButton>
        </aside>

      </section>
      
      <section id='about'>
            <h2>Sobre Mim</h2>
              <p> Sou um desenvolvedor Full Stack junior apaixonado por transformar ideias em soluções criativas, funcionais e com propósito. Tenho uma abordagem prática, centrada na utilidade e na inovação, buscando sempre entregar o máximo valor com eficiência e objetividade. </p>
                <p> Gosto de explorar novas tecnologias, criar experiências marcantes para os usuários e desenvolver projetos que façam a diferença — tanto em escala técnica quanto humana. Acredito que um bom projeto nasce do equilíbrio entre lógica, criatividade e intenção. </p>
                    <strong>
                      <q>A lógica é a anatomia do pensamento. -  Aristóteles</q>
                    </strong>
      </section>

      <section id='projects'>
          <h3>Projetos</h3>
        <article>
          <Projetos codegh='https://github.com/devdaniel28/passwordGenerator' link='https://geradordesenhas001.netlify.app/' title='Gerador de Senha' desq='Um gerador de Senha aletorio podendo ecolher quais caracteres deseja ter na senha e o tamanho da senha.' img='domain.svg'>
            <JavaScriptSvg/>
              <HtmlSvg/>
                <CssSvg/>
          </Projetos>

          <Projetos codegh='https://github.com/devdaniel28/ageChecker' link='https://agechecker01.netlify.app/' title='Age Checker' desq='Um verificador de idade que dis quantos anos e meses de idade você tem.' img='domain.svg'>
            <JavaScriptSvg/>
              <HtmlSvg/>
                <CssSvg/>
          </Projetos>

          <Projetos codegh='https://github.com/devdaniel28/Stopwatch' link='https://stopwatchfordvcdaniel.netlify.app/' title='StopWatch' desq='Um conometro simples feito com o basico para pratica de estados no JavaScript.' img='domain.svg'>
            <JavaScriptSvg/>
              <HtmlSvg/>
                <CssSvg/>
          </Projetos>

          <Projetos codegh='https://github.com/devdaniel28/IPConverter' link='https://converterip.vercel.app/' title='Ip Converter' desq='Um site que pega os ips é tranformas em binario usando manipulação de array no JavaScript' img='domain.svg'>
              <JavaScriptSvg/>
               <HtmlSvg/>
                <CssSvg/>
          </Projetos>

          <Projetos codegh='https://github.com/devdaniel28/timeManager' link='https://time-manager01.vercel.app/' title='Timer Manage' desq='Um site no qual tem conometro é timer junto do relogio mundial' img='domain.svg'>
              <JavaScriptSvg/>
                <CssSvg/>
                  <ReactSvg/>
          </Projetos>
        </article>
      </section>

      <section id='skills'>
        <h2>Skills</h2>
          <article>
            <HtmlSvg/>
              <ProgressBar valuebar='98' />
            <CssSvg/>
              <ProgressBar valuebar='99' />
            <JavaScriptSvg/>
              <ProgressBar valuebar='97' />
            <ReactSvg/>
              <ProgressBar valuebar='80' />
          </article>
      </section>
          
      <footer id='contact'>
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
    </>
  );
}
