import Image from "next/image";

//! Components
import LinkButton from "@/components/ui/LinkButton/LinkButton";
import Projetos from "@/components/ui/Projetos/Projetos";
import { ReactSvg } from "@/components/Svg/ReactSvg/ReactSvg";
import { JavaScriptSvg } from "@/components/Svg/JavaScriptSvg/JavaScriptSvg";
import { CssSvg } from "@/components/Svg/CssSvg/CssSvg";
import { HtmlSvg } from "@/components/Svg/HtmlSvg/HtmlSvg";
import { ProgressBar } from "@/components/ui/ProgressBar/ProgressBar";

export default function Home() {
  return (
    <>
      <section id='about'>
        <h2>Sobre Mim</h2>
            <p> Sou um desenvolvedor Full Stack junior apaixonado por transformar ideias em soluções criativas, funcionais e com propósito. Tenho uma abordagem prática, centrada na utilidade e na inovação, buscando sempre entregar o máximo valor com eficiência e objetividade. </p>
                <p> Gosto de explorar novas tecnologias, criar experiências marcantes para os usuários e desenvolver projetos que façam a diferença — tanto em escala técnica quanto humana. Acredito que um bom projeto nasce do equilíbrio entre lógica, criatividade e intenção. </p>
          <strong>
            <q>A lógica é a anatomia do pensamento. -  Aristóteles</q>
          </strong>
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


    </>
  );
}
