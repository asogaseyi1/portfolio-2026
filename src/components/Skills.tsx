import type { SkillGroup } from '../data/types';
import { Reveal } from './Reveal';

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <Reveal className="section__head">
        <p className="eyebrow">Toolbox</p>
        <h2 id="skills-title" className="section__title">
          What I build with
        </h2>
      </Reveal>
      <div className="skills">
        {groups.map((g, i) => (
          <Reveal key={g.label} className="skills__group" delay={i * 70}>
            <h3 className="skills__label mono">{g.label}</h3>
            <ul className="skills__list">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
