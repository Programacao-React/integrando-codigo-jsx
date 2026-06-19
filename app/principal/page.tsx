import { Acomodacao, Cabecalho, Menu } from "@/components/interface"

export default function Page(){
    //return Acomodacao()
   // const nome = "Rogério"
    return(
        <div>
            {Cabecalho()}
            {Menu()}
            {Acomodacao()}
        </div>
    )
}