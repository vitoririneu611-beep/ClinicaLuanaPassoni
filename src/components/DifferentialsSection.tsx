import { DIFFERENTIALS } from '../data/clinic';
import { DifferentialIcon } from './ProcedureIcon';

export function DifferentialsSection() {
  return (
    <section className="border-t border-hairline bg-porcelain py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[13px] text-gold-dark">Experiência e diferenciais</p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] text-espresso">
              Cuidado pensado em cada encontro.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] font-light text-taupe">
              Mais do que procedimentos estéticos, buscamos proporcionar uma experiência calma, respeitosa e próxima em todos os detalhes do atendimento.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-hairline">
              {DIFFERENTIALS.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 border-b border-hairline py-6 sm:grid-cols-12 sm:items-start sm:gap-6"
                >
                  <div className="flex items-center gap-4 sm:col-span-2">
                    <span className="font-serif text-[18px] tabular-nums text-gold-dark">
                      {item.number}
                    </span>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush/80 text-gold-dark sm:hidden">
                      <DifferentialIcon iconKey={item.iconKey} className="h-[18px] w-[18px]" />
                    </div>
                  </div>

                  <div className="hidden sm:flex sm:col-span-1 items-center pt-0.5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush/80 text-gold-dark">
                      <DifferentialIcon iconKey={item.iconKey} className="h-[18px] w-[18px]" />
                    </div>
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="font-serif text-[23px] font-medium leading-[1.2] text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] md:text-[15px] leading-[1.65] font-light text-taupe">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
