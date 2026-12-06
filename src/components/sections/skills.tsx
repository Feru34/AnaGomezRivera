import type { Dictionary } from "@/i18n/get-dictionary";
import { Section } from "@/components/ui/section";

const groupTitle = "font-semibold text-oro-oscuro dark:text-oro-claro";

export function Skills({ dict }: { dict: Dictionary["skills"] }) {
  return (
    <Section id="skills" title={dict.title}>
      <div className="grid max-w-3xl gap-x-12 gap-y-10 sm:grid-cols-2">
        {dict.groups.map((group) => (
          <div key={group.title}>
            <h3 className={groupTitle}>{group.title}</h3>
            <ul className="mt-3 space-y-1.5">
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className={groupTitle}>{dict.languagesTitle}</h3>
          <dl className="mt-3 space-y-1.5">
            {dict.languages.map(({ name, level }) => (
              <div key={name} className="flex items-baseline gap-3">
                <dt>{name}</dt>
                <span aria-hidden className="flex-1 border-b border-dotted border-niebla/40 dark:border-bruma/30" />
                <dd className="text-niebla dark:text-bruma">{level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
