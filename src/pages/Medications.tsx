import Cards from "../components/Cards";
import Modal from "../components/modal";

export default function Medications() {

    return (
        <section className="flex flex-col gap-2 pt-6 max-w-mobile mx-auto">
            <div>
                <p className="font-bold text-blue-primary">MINHA SAÚDE</p>
            </div>
            <div>
                <h1 className="text-40 leading-tight font-bold text-text-primary">Medicamentos Ativos</h1>
            </div>
            <div>
                <p className="text-18 text-text-secondary">Você tem 4{} prescrições em andamento para hoje.</p>
            </div>
            <div>
                <Cards />
                <Cards />
                <Cards />
                <Cards />
            </div>
            <div className="py-4">
                <Modal />
            </div>
        </section>
    )
}