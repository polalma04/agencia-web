import { processSection } from "@/content/home";
import { Container } from "@/components/ui/container";

/**
 * Cómo trabajamos, contado sobre la rejilla de semanas: cada paso es un clip
 * que ocupa las semanas que dura (los datos de `weeks` en el contenido).
 */
export function Process() {
  const { steps, weekLabels } = processSection;
  const lanes = ["var(--lane-1)", "var(--lane-3)", "var(--lane-2)", "var(--lane-4)"];
  return (
    <section id="proceso" aria-labelledby="proceso-title" className="py-[var(--section-gap-s)]">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="proceso-title" className="lg:col-span-6">
            {processSection.title}
          </h2>
          <p className="lead text-ink-2 lg:col-span-5 lg:col-start-8">{processSection.description}</p>
        </div>

        <div className="sheet mt-16 overflow-hidden rounded-card">
          {/* Regla de semanas (solo escritorio) */}
          <div className="hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] border-b border-rule lg:grid">
            <span className="px-8 py-4 text-sm text-muted">Paso</span>
            <div className="grid grid-cols-5">
              {weekLabels.map((w) => (
                <span key={w} className="border-l border-rule px-4 py-4 text-sm text-muted">
                  {w}
                </span>
              ))}
            </div>
          </div>
          <ol className="grid">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="grid border-b border-rule last:border-b-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
              >
                <div className="flex flex-col gap-2 px-6 py-7 sm:px-8">
                  <h3>
                    {i + 1}. {step.title}
                  </h3>
                  <p className="text-ink-2">{step.description}</p>
                  <p className="text-sm text-muted lg:hidden">{step.duration}</p>
                </div>
                <div className="timegrid relative hidden grid-cols-5 items-center [--beat:calc(100%/5)] [--row:100%] lg:grid">
                  <span
                    className="clip mx-2 flex h-12 items-center px-4 text-sm font-medium text-ink"
                    style={
                      {
                        "--c": lanes[i % lanes.length],
                        gridColumn: `${step.weeks[0]} / ${step.weeks[1] + 1}`,
                      } as React.CSSProperties
                    }
                  >
                    {step.duration}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
