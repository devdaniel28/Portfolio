const styles = require('./projects.module.css')
import Projetos from "@/components/ui/Projetos/Projetos";
import { ReactSvg } from "@/components/Svg/ReactSvg/ReactSvg";
import { JavaScriptSvg } from "@/components/Svg/JavaScriptSvg/JavaScriptSvg";
import { CssSvg } from "@/components/Svg/CssSvg/CssSvg";
import { HtmlSvg } from "@/components/Svg/HtmlSvg/HtmlSvg";

export default function projects() {
    return (
        <section className={styles.projects}>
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
    )
}