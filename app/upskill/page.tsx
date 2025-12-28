import { SectionHeading, Card } from "@/components/ui";
import { MotionReveal } from "@/components/motion-reveal";
import { UpskillClient } from "@/app/upskill/UpskillClient";
import plan from "@/content/upskill.json";

export const metadata = {
  title: "Upskill Roadmap"
};

export default function UpskillPage() {
  return (
    <div className="section-padding">
      <div className="container-base space-y-10">
        <SectionHeading
          eyebrow="Upskill"
          title="4-Week Upskill Plan"
          subtitle="Focused roadmap for modern .NET backend practices and production-ready delivery."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {plan.map((item, index) => (
            <MotionReveal key={item.week} delay={index * 0.1}>
              <Card>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                  {item.week}
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{item.focus}</p>
              </Card>
            </MotionReveal>
          ))}
        </div>

        <UpskillClient />
      </div>
    </div>
  );
}
