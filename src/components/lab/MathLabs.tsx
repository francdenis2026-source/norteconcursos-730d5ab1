import * as React from "react";
import { arranjo, combinacao, compoundInterest, detect, factor, fat, frac, fracText, minus, money, num, paSum, paTerm, pct, permutaRepetida, pgSum, pgTerm, REGION_NAME, regionsOf, ruleOfThree, same, SET_OPS, simpleInterest, solveVenn, times, type Magnitude, type SetOp } from "@/lib/lab/math";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { Answer, Bench, Choice, Fr, Note, Num, Steps } from "./parts";

/** Teclado nas partes clicáveis dos desenhos. */
const press = (go: () => void) => ({ role: "button", tabIndex: 0, onClick: go, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } } });
const sup = (n: number) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]!);

// ───────── Conjuntos ─────────
const CIRCLES = { 2: [[155, 120, 88], [265, 120, 88]], 3: [[160, 108, 82], [260, 108, 82], [210, 190, 82]] } as const;
const SPOT: Record<2 | 3, [number, number][]> = {
  2: [[38, 218], [112, 126], [308, 126], [210, 126]],
  3: [[38, 268], [118, 92], [302, 92], [210, 82], [210, 238], [152, 164], [268, 164], [210, 142]],
};
function Venn({ sets, on, onToggle, labels, marks, mini }: { mini?: boolean; sets: 2 | 3; on: number[]; onToggle?: ((r: number) => void) | undefined; labels?: (string | number | string[])[] | undefined; marks?: { ok: number[]; bad: number[] } | undefined }) {
  const id = React.useId().replace(/[^a-z0-9]/gi, ""), circles = CIRCLES[sets], h = sets === 2 ? 236 : 286;
  const click = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onToggle) return;
    const m = e.currentTarget.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    onToggle(circles.reduce((r, [x, y, rad], i) => (Math.hypot(p.x - x, p.y - y) <= rad ? r | (1 << i) : r), 0));
  };
  return (
    <svg className="lab-draw lab-venn" data-mini={mini || undefined} aria-hidden={mini || undefined} viewBox={`0 0 420 ${h}`} onClick={click} data-live={!!onToggle || undefined} role="img" aria-label={`Diagrama com ${sets} conjuntos. Pintado: ${on.length ? on.map((r) => REGION_NAME[sets][r]).join(", ") : "nada"}`}>
      <defs>
        {circles.map(([x, y, r], i) => <clipPath key={i} id={`${id}c${i}`}><circle cx={x} cy={y} r={r} /></clipPath>)}
        {circles.map(([x, y, r], i) => <mask key={i} id={`${id}m${i}`}><rect width="420" height={h} fill="#fff" /><circle cx={x} cy={y} r={r} fill="#000" /></mask>)}
      </defs>
      <rect className="lab-venn__all" x="2" y="2" width="416" height={h - 4} rx="10" />
      {circles.map(([x, y, r], i) => <circle key={i} className="lab-venn__soft" data-set={"abc"[i]} cx={x} cy={y} r={r} />)}
      {on.map((r) => circles.reduce<React.ReactElement>((inner, _, i) => (r & (1 << i) ? <g clipPath={`url(#${id}c${i})`}>{inner}</g> : <g mask={`url(#${id}m${i})`}>{inner}</g>),
        <rect className="lab-venn__fill" data-mark={marks?.bad.includes(r) ? "bad" : marks?.ok.includes(r) ? "ok" : undefined} x="2" y="2" width="416" height={h - 4} rx="10" />)).map((g, i) => <React.Fragment key={on[i]}>{g}</React.Fragment>)}
      {circles.map(([x, y, r], i) => <circle key={i} className="lab-venn__ring" data-set={"abc"[i]} cx={x} cy={y} r={r} />)}
      {!mini && <><text className="lab-venn__name" data-set="a" x={sets === 2 ? 66 : 76} y={sets === 2 ? 42 : 36}>A</text><text className="lab-venn__name" data-set="b" x={sets === 2 ? 354 : 344} y={sets === 2 ? 42 : 36}>B</text>
        {sets === 3 && <text className="lab-venn__name" data-set="c" x="306" y="256">C</text>}</>}
      {!mini && labels?.map((l, r) => {
        const [x, y] = SPOT[sets][r]!, lines = Array.isArray(l) ? Array.from({ length: Math.ceil(l.length / 2) }, (_, i) => l.slice(i * 2, i * 2 + 2).join("  ")) : [l];
        return <text key={r} className="lab-venn__n" data-lit={on.includes(r) || undefined} x={x} y={y - (lines.length - 1) * 10}>{lines.slice(0, 3).map((t, i) => <tspan key={i} x={x} dy={i ? 21 : 0}>{i === 2 && lines.length > 3 ? "…" : t}</tspan>)}</text>;
      })}
    </svg>
  );
}
export function SetsLab() {
  const [tab, setTab] = React.useState<"ver" | "pintar" | "resolver">("ver");
  return (
    <>
      <Choice label="Atividade" value={tab} onChange={setTab} options={[{ id: "ver", label: "Ver operações" }, { id: "pintar", label: "Eu pinto" }, { id: "resolver", label: "Resolver problema" }]} />
      {tab === "ver" ? <SetOps /> : tab === "pintar" ? <Paint /> : <VennProblem />}
    </>
  );
}
const list = (s: string) => [...new Set(s.split(/[\s,;]+/).filter(Boolean))];
function SetOps() {
  const [id, setId] = React.useState("inter");
  const [a, setA] = React.useState("1, 2, 3, 4"), [b, setB] = React.useState("3, 4, 5, 6"), [c, setC] = React.useState("4, 6, 7");
  const op = SET_OPS.find((o) => o.id === id)!, [A, B, C] = [list(a), list(b), list(c)];
  const all = [...new Set([...A, ...B, ...(op.sets === 3 ? C : []), "8", "9"])].sort((x, y) => x.localeCompare(y, "pt-BR", { numeric: true }));
  const out = all.filter((x) => op.test(A.includes(x), B.includes(x), C.includes(x)));
  const where = (x: string) => (A.includes(x) ? 1 : 0) + (B.includes(x) ? 2 : 0) + (op.sets === 3 && C.includes(x) ? 4 : 0);
  return (
    <>
      <div className="lab-ops" role="group" aria-label="Operação">{SET_OPS.map((o) => <button key={o.id} type="button" aria-pressed={o.id === id} onClick={() => setId(o.id)}><Venn mini sets={o.sets} on={regionsOf(o)} /><span>{o.label}</span></button>)}</div>
      <Bench stage={<Venn sets={op.sets} on={regionsOf(op)} labels={REGION_NAME[op.sets].map((_, r) => all.filter((x) => where(x) === r))} />}>
        <h4>{op.label}</h4><p>{op.words}</p>
        <Answer label={op.label}>{out.length ? `{${out.join(", ")}}` : "∅ (vazio)"}</Answer>
        <div className="lab-setin">
          {([["A", a, setA], ["B", b, setB], ...(op.sets === 3 ? [["C", c, setC] as const] : [])] as const).map(([n, v, set]) => <label key={n} data-set={n.toLowerCase()}><b>{n} =</b><input value={v} maxLength={60} onChange={(e) => set(e.target.value)} /></label>)}
        </div>
        <p>Mude os elementos e veja cada um ir para a sua parte. O 8 e o 9 ficam de fora, para o complementar aparecer.</p>
      </Bench>
    </>
  );
}
function Paint() {
  const [at, setAt] = React.useState(1);
  const [on, setOn] = React.useState<number[]>([]);
  const [checked, setChecked] = React.useState(false);
  const op: SetOp = SET_OPS[at]!, right = regionsOf(op), names = REGION_NAME[op.sets];
  const ok = on.length === right.length && on.every((r) => right.includes(r));
  const toggle = (r: number) => { setChecked(false); setOn((x) => (x.includes(r) ? x.filter((y) => y !== r) : [...x, r])); };
  const lack = right.filter((r) => !on.includes(r)), extra = on.filter((r) => !right.includes(r));
  return (
    <Bench stage={<Venn sets={op.sets} on={on} onToggle={toggle} marks={checked ? { ok: on.filter((r) => right.includes(r)), bad: extra } : undefined} />}>
      <h4 className="lab-ask">Pinte {op.label}</h4>
      <p>Toque nas partes do desenho ou use a lista.</p>
      <Choice label="Partes do diagrama" value={""} onChange={(n) => toggle(names.indexOf(n))} options={names.map((n) => ({ id: n, label: n }))} pressed={on.map((r) => names[r]!)} />
      <div className="lab-actions"><button type="button" className="lab-main" onClick={() => setChecked(true)}>Conferir</button><button type="button" className="lab-btn" onClick={() => { setAt((at + 1 + Math.floor(Math.random() * (SET_OPS.length - 1))) % SET_OPS.length); setOn([]); setChecked(false); }}>Outra operação</button></div>
      {checked && <Note tone={ok ? "ok" : "bad"}>{ok ? "Certo. " : `Ainda não. ${lack.length ? `Falta pintar: ${lack.map((r) => names[r]).join(", ")}. ` : ""}${extra.length ? `Sobrou: ${extra.map((r) => names[r]).join(", ")}. ` : ""}`}{op.words}</Note>}
    </Bench>
  );
}
function VennProblem() {
  const [sets, setSets] = React.useState<"2" | "3">("2");
  const [v, setV] = React.useState({ total: 100, a: 60, b: 50, c: 30, ab: 25, ac: 12, bc: 10, abc: 6 });
  const n = sets === "2" ? 2 : 3, s = solveVenn(v, n), r = s.regions;
  const field = (k: keyof typeof v, label: string) => <Num key={k} label={label} value={v[k]} onChange={(x) => setV({ ...v, [k]: Math.round(x) })} max={9999} />;
  return (
    <>
      <div className="lab-tools"><Choice label="Quantidade de conjuntos" value={sets} onChange={setSets} options={[{ id: "2", label: "2 conjuntos" }, { id: "3", label: "3 conjuntos" }]} />
        {field("total", "Total")}{field("a", "A")}{field("b", "B")}{n === 3 && field("c", "C")}{field("ab", "A e B")}{n === 3 && <>{field("ac", "A e C")}{field("bc", "B e C")}{field("abc", "A, B e C")}</>}</div>
      <Bench stage={<><Venn sets={n} on={r.map((x, i) => (x < 0 ? i : -1)).filter((i) => i >= 0)} labels={r} marks={{ ok: [], bad: r.map((_, i) => i) }} /><p className="lab-caption">Digite os números do enunciado. “Gostam de A” inclui quem também gosta dos outros.</p></>}>
        {s.ok ? (
          <Steps title="De dentro para fora">{n === 2 ? [
            `Comece pelo meio: A e B = ${v.ab}.`, `Só A: ${v.a} − ${v.ab} = ${r[1]}.`, `Só B: ${v.b} − ${v.ab} = ${r[2]}.`,
            `Pelo menos um: ${v.a} + ${v.b} − ${v.ab} = ${s.union}.`, `Nenhum: ${v.total} − ${s.union} = ${r[0]}.`,
          ] : [
            `Comece pelos três: ${v.abc}.`, `Tire os três de cada dupla: só A e B = ${r[3]}, só A e C = ${r[5]}, só B e C = ${r[6]}.`,
            `Só A: ${v.a} − ${r[3]} − ${r[5]} − ${v.abc} = ${r[1]}.`, `Só B: ${v.b} − ${r[3]} − ${r[6]} − ${v.abc} = ${r[2]}.`, `Só C: ${v.c} − ${r[5]} − ${r[6]} − ${v.abc} = ${r[4]}.`,
            `Pelo menos um: some todas as partes = ${s.union}.`, `Nenhum: ${v.total} − ${s.union} = ${r[0]}.`,
          ]}</Steps>
        ) : <Note tone="bad">Estes números não fecham: {r.map((x, i) => (x < 0 ? `“${REGION_NAME[n][i]}” ficou negativo (${x})` : "")).filter(Boolean).join(", ")}. Confira se a interseção não é maior que o conjunto e se o total comporta todos.</Note>}
      </Bench>
    </>
  );
}

// ───────── Probabilidade ─────────
export function ProbabilityLab() {
  const [tab, setTab] = React.useState<"dois" | "urna">("dois");
  return (
    <>
      <Choice label="Situação" value={tab} onChange={setTab} options={[{ id: "dois", label: "Dois eventos" }, { id: "urna", label: "Sorteios seguidos" }]} />
      {tab === "dois" ? <TwoEvents /> : <Urn />}
    </>
  );
}
function TwoEvents() {
  const [v, setV] = React.useState({ total: 40, a: 20, b: 16, ab: 8 });
  const [q, setQ] = React.useState<"ou" | "e" | "dado" | "ind">("ou");
  const onlyA = v.a - v.ab, onlyB = v.b - v.ab, none = v.total - onlyA - onlyB - v.ab, ok = onlyA >= 0 && onlyB >= 0 && none >= 0 && v.total > 0;
  const cells = ok ? [...Array<string>(onlyA).fill("a"), ...Array<string>(v.ab).fill("ab"), ...Array<string>(onlyB).fill("b"), ...Array<string>(none).fill("n")] : [];
  const lit = (k: string) => (q === "ou" ? k !== "n" : k === "ab"), out = (k: string) => q === "dado" && (k === "a" || k === "n");
  const pa = frac(v.a, v.total || 1), pb = frac(v.b, v.total || 1), pab = frac(v.ab, v.total || 1), prod = times(pa, pb), ind = same(prod, pab);
  return (
    <>
      <div className="lab-tools"><Num label="Total" value={v.total} min={1} max={100} onChange={(x) => setV({ ...v, total: Math.round(x) })} /><Num label="Evento A" value={v.a} max={100} onChange={(x) => setV({ ...v, a: Math.round(x) })} /><Num label="Evento B" value={v.b} max={100} onChange={(x) => setV({ ...v, b: Math.round(x) })} /><Num label="A e B" value={v.ab} max={100} onChange={(x) => setV({ ...v, ab: Math.round(x) })} /></div>
      <Choice label="Pergunta" value={q} onChange={setQ} options={[{ id: "ou", label: "A ou B" }, { id: "e", label: "A e B" }, { id: "dado", label: "A, sabendo que B" }, { id: "ind", label: "São independentes?" }]} />
      {!ok ? <Note tone="bad">Estes números não fecham: a parte comum não pode passar de A nem de B, e tudo precisa caber no total.</Note> : (
        <Bench stage={
          <>
            <div className="lab-dots" role="img" aria-label={`${v.total} casos: ${onlyA} só A, ${v.ab} nos dois, ${onlyB} só B e ${none} em nenhum`}>{cells.map((k, i) => <i key={i} data-k={k} data-lit={lit(k) || undefined} data-out={out(k) || undefined} />)}</div>
            <p className="lab-legend"><span data-k="a">Só A: {onlyA}</span><span data-k="ab">A e B: {v.ab}</span><span data-k="b">Só B: {onlyB}</span><span data-k="n">Nenhum: {none}</span></p>
            <p className="lab-caption">{q === "dado" ? "O que está fora de B saiu da conta." : "Os casos acesos são os que contam."}</p>
          </>
        }>
          <div aria-live="polite">
            {q === "ou" && <><p className="lab-eq">P(A ∪ B) = <Fr n={`${v.a} + ${v.b} − ${v.ab}`} d={v.total} /> = {fracText(frac(v.a + v.b - v.ab, v.total))} = {pct(frac(v.a + v.b - v.ab, v.total))}</p>
              <Steps>{[`Some os dois eventos: ${v.a} + ${v.b} = ${v.a + v.b}.`, v.ab ? `Os ${v.ab} que estão nos dois foram contados duas vezes. Tire uma: ${v.a + v.b - v.ab}.` : "Não há casos em comum: os eventos são mutuamente exclusivos, e basta somar.", `Divida pelo total: ${v.total}.`]}</Steps></>}
            {q === "e" && <><p className="lab-eq">P(A ∩ B) = <Fr n={v.ab} d={v.total} /> = {fracText(pab)} = {pct(pab)}</p><Steps>{["Conte só quem está nos dois ao mesmo tempo.", `São ${v.ab} em ${v.total}.`]}</Steps></>}
            {q === "dado" && (v.b ? <><p className="lab-eq">P(A | B) = <Fr n={v.ab} d={v.b} /> = {fracText(frac(v.ab, v.b))} = {pct(frac(v.ab, v.b))}</p><Steps>{[`“Sabendo que B” elimina todos os que não estão em B. O total cai de ${v.total} para ${v.b}.`, `Dentro de B, ${v.ab} também estão em A.`]}</Steps><Note tone="bad"><strong>Erro comum:</strong> continuar dividindo por {v.total}.</Note></> : <Note tone="bad">Com B vazio, não dá para calcular “sabendo que B”.</Note>)}
            {q === "ind" && <><p className="lab-eq">P(A) × P(B) = {fracText(pa)} × {fracText(pb)} = {fracText(prod)}</p><p className="lab-eq">P(A ∩ B) = {fracText(pab)}</p><Note tone={ind ? "ok" : "bad"}>{ind ? "Os dois valores são iguais: são independentes. Saber que B aconteceu não muda a chance de A." : "Os valores são diferentes: não são independentes. Saber que B aconteceu muda a chance de A."}</Note><p>Para testar, tente total 40, A 20, B 16 e A e B 8.</p></>}
          </div>
        </Bench>
      )}
    </>
  );
}
function Urn() {
  const [red, setRed] = React.useState(3), [blue, setBlue] = React.useState(5), [back, setBack] = React.useState<"sem" | "com">("sem");
  const [path, setPath] = React.useState<string>("VV");
  const all = red + blue, k = back === "com" ? 0 : 1;
  const first = (c: string) => frac(c === "V" ? red : blue, all);
  const second = (a: string, c: string) => ({ n: Math.max(0, (c === "V" ? red : blue) - (a === c ? k : 0)), d: all - k });
  const p = (x: string) => { const s = second(x[0]!, x[1]!); return times(first(x[0]!), frac(s.n, s.d)); };
  const name = (c: string) => (c === "V" ? "vermelha" : "azul"), s = second(path[0]!, path[1]!), one = minus({ n: 1, d: 1 }, p("AA"));
  const LEAF: Record<string, number> = { VV: 34, VA: 98, AV: 170, AA: 234 }, MID: Record<string, number> = { V: 66, A: 202 };
  const amount = (c: string) => (c === "V" ? red : blue);
  const branch = (d: string, on: boolean, x: number, y: number, text: string) => <g><path className="lab-branch" data-on={on || undefined} d={d} /><rect className="lab-tag" x={x - 23} y={y - 12} width="46" height="24" rx="6" /><text className="lab-tag__t" data-on={on || undefined} x={x} y={y + 5}>{text}</text></g>;
  return (
    <>
      <div className="lab-tools"><Num label="Vermelhas" value={red} min={1} max={12} onChange={(x) => setRed(Math.round(x))} /><Num label="Azuis" value={blue} min={1} max={12} onChange={(x) => setBlue(Math.round(x))} />
        <Choice label="Reposição" value={back} onChange={setBack} options={[{ id: "sem", label: "Sem devolver a bola" }, { id: "com", label: "Devolvendo a bola" }]} /></div>
      <Bench stage={
        <>
          <svg className="lab-draw" viewBox="0 0 600 268" role="group" aria-label={`Urna com ${red} vermelhas e ${blue} azuis e árvore dos dois sorteios`}>
            <path className="lab-jar" d="M22 62h112M30 62v14c-12 8-16 18-16 32v98c0 16 8 24 24 24h80c16 0 24-8 24-24v-98c0-14-4-24-16-32V62" />
            {Array.from({ length: all }, (_, i) => { const row = Math.floor(i / 5); return <circle key={i} className="lab-ball" data-c={(i * 7) % all < red || (all % 7 === 0 && i < red) ? "V" : "A"} cx={34 + (i % 5) * 22 + (row % 2 ? 0 : 0)} cy={214 - row * 23} r="10" />; })}
            {["V", "A"].map((c) => <React.Fragment key={c}>
              {branch(`M176 134C204 134 200 ${MID[c]} 236 ${MID[c]}`, path[0] === c, 206, (134 + MID[c]!) / 2, `${amount(c)}/${all}`)}
              {["V", "A"].map((d) => { const y = second(c, d); return <React.Fragment key={d}>{branch(`M260 ${MID[c]}C320 ${MID[c]} 320 ${LEAF[c + d]} 392 ${LEAF[c + d]}`, path === c + d, 326, (MID[c]! + LEAF[c + d]!) / 2, `${y.n}/${y.d}`)}</React.Fragment>; })}
            </React.Fragment>)}
            {["V", "A"].map((c) => <circle key={c} className="lab-ball" data-c={c} cx="248" cy={MID[c]} r="13" />)}
            {Object.entries(LEAF).map(([x, y]) => <g key={x} className="lab-leaf" data-on={x === path || undefined} aria-pressed={x === path} aria-label={`${name(x[0]!)} e depois ${name(x[1]!)}: ${fracText(p(x))}`} {...press(() => setPath(x))}>
              <rect x="388" y={y - 26} width="206" height="52" rx="10" /><circle className="lab-ball" data-c={x[0]} cx="412" cy={y} r="11" /><circle className="lab-ball" data-c={x[1]} cx="438" cy={y} r="11" />
              <text className="lab-leaf__t" x="462" y={y + 6}>{fracText(p(x))}</text><text className="lab-leaf__p" x="584" y={y + 5}>{pct(p(x))}</text>
            </g>)}
          </svg>
          <p className="lab-caption">Toque em um dos quatro finais para ver a conta do caminho.</p>
        </>
      }>
        <Steps>{[`1ª bola ${name(path[0]!)}: ${amount(path[0]!)} em ${all}.`, back === "com" ? "A bola voltou: a urna fica igual. Os sorteios são independentes." : `A bola não voltou: sobram ${all - 1}${path[0] === path[1] ? `, e uma ${name(path[0]!)} a menos` : ""}.`, `2ª bola ${name(path[1]!)}: ${s.n} em ${s.d}.`, `“E depois” multiplica: ${fracText(p(path))}.`]}</Steps>
        <h4>Perguntas de prova</h4>
        <p><strong>Uma de cada cor, em qualquer ordem:</strong> some os dois caminhos. {fracText(p("VA"))} + {fracText(p("AV"))} = {fracText(frac(p("VA").n * p("AV").d + p("AV").n * p("VA").d, p("VA").d * p("AV").d))}.</p>
        <p><strong>Pelo menos uma vermelha:</strong> 1 menos “nenhuma vermelha”. 1 − {fracText(p("AA"))} = {fracText(one)} = {pct(one)}.</p>
      </Bench>
    </>
  );
}

// ───────── Fatorial e contagem ─────────
export function CountingLab() {
  const [tab, setTab] = React.useState<"fat" | "qual" | "ana">("fat");
  return (
    <>
      <Choice label="Atividade" value={tab} onChange={setTab} options={[{ id: "fat", label: "Fatorial" }, { id: "qual", label: "Arranjo ou combinação?" }, { id: "ana", label: "Anagramas" }]} />
      {tab === "fat" ? <Factorial /> : tab === "qual" ? <WhichCount /> : <Anagram />}
    </>
  );
}
function Factorial() {
  const [n, setN] = React.useState(6), [k, setK] = React.useState(4);
  const cut = Math.min(k, n), top = Array.from({ length: n }, (_, i) => n - i);
  return (
    <>
      <div className="lab-tools"><Num label="n" value={n} min={0} max={12} onChange={(x) => setN(Math.round(x))} /><Num label="Dividir por k!" value={cut} min={0} max={n} onChange={(x) => setK(Math.round(x))} /></div>
      <Bench stage={
        <>
          <p className="lab-eq">{n}! = {n > 1 ? `${top.join(" × ")} = ` : ""}{num(fat(n))}</p>
          <div className="lab-cancel" role="img" aria-label={`${n}! dividido por ${cut}! sobra ${num(fat(n) / fat(cut))}`}>
            <span><b>{n}!</b><b>{cut}!</b></span><em>=</em>
            <div><div>{(n ? top : [1]).map((x) => <i key={x} data-cut={x <= cut || undefined}>{x}</i>)}</div><div>{(cut ? Array.from({ length: cut }, (_, i) => cut - i) : [1]).map((x) => <i key={x} data-cut={cut > 0 || undefined}>{x}</i>)}</div></div>
            <em>=</em><strong>{num(fat(n) / fat(cut))}</strong>
          </div>
          <p className="lab-caption">Riscado: aparece em cima e embaixo, então se cancela.</p>
        </>
      }>
        <Steps>{[`Abra o maior e pare quando chegar em ${cut}!.`, "O que aparece em cima e embaixo se cancela.", n === cut ? "Tudo se cancela: sobra 1." : `Sobra ${top.filter((x) => x > cut).join(" × ")} = ${num(fat(n) / fat(cut))}.`]}</Steps>
        {n < 2 && <Note>Por definição, 0! = 1 e 1! = 1.</Note>}
        <Note tone="bad"><strong>Erro comum:</strong> {n}! ÷ {cut}! não é ({n} ÷ {cut})!. Também não some: 3! + 2! é 8, e 5! é 120.</Note>
      </Bench>
    </>
  );
}
function WhichCount() {
  const [n, setN] = React.useState(8), [k, setK] = React.useState(3), [order, setOrder] = React.useState<"sim" | "nao">("nao"), [rep, setRep] = React.useState<"nao" | "sim">("nao");
  const p = Math.min(k, n), ordered = order === "sim", prod = (m: number, c: number) => Array.from({ length: c }, (_, i) => m - i).join(" × ") || "1";
  const kind = ordered && rep === "sim" ? "Princípio multiplicativo" : ordered ? (p === n ? "Permutação" : "Arranjo") : "Combinação";
  const total = ordered && rep === "sim" ? BigInt(n) ** BigInt(p) : ordered ? arranjo(n, p) : combinacao(n, p);
  return (
    <>
      <div className="lab-tools"><Num label="Tenho (n)" value={n} min={1} max={20} onChange={(x) => setN(Math.round(x))} /><Num label="Escolho (k)" value={p} min={1} max={Math.min(n, 10)} onChange={(x) => setK(Math.round(x))} />
        <div className="lab-field"><span>Trocar a ordem muda o resultado?</span><Choice label="A ordem importa" value={order} onChange={setOrder} options={[{ id: "sim", label: "Muda (senha, pódio)" }, { id: "nao", label: "Não muda (equipe)" }]} /></div>
        {ordered && <div className="lab-field"><span>Pode repetir?</span><Choice label="Repetição" value={rep} onChange={setRep} options={[{ id: "nao", label: "Não" }, { id: "sim", label: "Sim" }]} /></div>}</div>
      <Bench stage={
        <>
          <div className="lab-slots" role="img" aria-label={`${p} posições: ${Array.from({ length: p }, (_, i) => `${rep === "sim" && ordered ? n : n - i} opções`).join(", ")}`}>
            {Array.from({ length: p }, (_, i) => <React.Fragment key={i}>{i > 0 && <em>×</em>}<span><b>{rep === "sim" && ordered ? n : n - i}</b><small>{ordered ? `${i + 1}ª posição` : `${i + 1}ª pessoa`}</small></span></React.Fragment>)}
            {!ordered && <><em>÷</em><span data-div><b>{p}!</b><small>ordens iguais</small></span></>}
          </div>
          <Answer label={kind}>{num(total)}</Answer>
          <p className="lab-caption">{ordered ? "Cada casa mostra quantas opções restam." : "Trocar a ordem forma o mesmo grupo. Por isso divide."}</p>
        </>
      }>
      <Steps>{ordered && rep === "sim" ? [`São ${p} posições, e cada uma tem ${n} opções.`, `${Array.from({ length: p }, () => n).join(" × ")} = ${num(total)}.`]
        : ordered ? [`1ª posição: ${n} opções. A cada escolha, sobra uma a menos.`, `${prod(n, p)} = ${num(total)}.`, p === n ? `Usou todos: é ${n}!.` : `Na fórmula: ${n}! ÷ (${n} − ${p})!.`]
        : [`Finja que a ordem importa: ${prod(n, p)} = ${num(arranjo(n, p))}.`, `Cada grupo de ${p} foi contado ${num(fat(p))} vezes (${p}! ordens). Divida: ${num(arranjo(n, p))} ÷ ${num(fat(p))}.`, `Resultado: ${num(total)}. Na fórmula: ${n}! ÷ (${p}! × ${n - p}!).`]}</Steps>
        <Note>{ordered ? "A ordem importa em senha, fila, pódio e cargos diferentes." : "A ordem não importa em equipe, comissão, dupla e aperto de mão."}</Note>
      </Bench>
    </>
  );
}
function Anagram() {
  const [w, setW] = React.useState("ARARA");
  const word = w.toUpperCase().replace(/[^\p{L}]/gu, "").slice(0, 14), p = permutaRepetida(word), tone = new Map(p.repeats.map(([l], i) => [l, i + 1]));
  return (
    <>
      <div className="lab-tools"><label className="lab-field"><span>Palavra</span><input value={w} maxLength={14} onChange={(e) => setW(e.target.value)} /></label></div>
      {!word ? <Note tone="bad">Digite uma palavra.</Note> : <Bench stage={
        <>
          <div className="lab-letters">{[...word].map((l, i) => <span key={i} data-r={tone.get(l)}>{l}</span>)}</div>
          <Answer label="Anagramas">{num(p.total)}</Answer>
          <p className="lab-caption">{p.repeats.length ? "Letras da mesma cor são iguais: trocar uma pela outra não muda a palavra." : "Todas as letras são diferentes."}</p>
        </>
      }>
        <Steps>{[`${p.n} letras: ${p.n}! = ${num(fat(p.n))}.`, p.repeats.length ? `${p.repeats.map(([l, n]) => `${l} aparece ${n} vezes`).join(" e ")}. Trocar letras iguais não cria palavra nova.` : "Nenhuma letra repetida: não há o que dividir.", p.repeats.length ? `Divida por ${p.repeats.map(([, n]) => `${n}!`).join(" × ")}: ${num(p.total)}.` : ""]}</Steps>
      </Bench>}
    </>
  );
}

const short = (x: number) => (Math.abs(x) >= 100000 ? x.toLocaleString("pt-BR", { notation: "compact", maximumFractionDigits: 1 }) : num(x));
/** Termos como colunas e, entre elas, o salto que se repete. */
function TermChart({ terms, at, jump, onPick }: { terms: number[]; at: number; jump: string; onPick: (i: number) => void }) {
  const W = 720, slot = W / terms.length, hi = Math.max(...terms, 0), lo = Math.min(...terms, 0), k = 168 / (hi - lo || 1), base = 92 + hi * k, x = (i: number) => slot * (i + 0.5), wide = Math.min(56, slot * 0.62);
  return (
    <svg className="lab-draw lab-chart" viewBox="0 0 720 312" role="group" aria-label="Termos da sequência">
      {terms.slice(1).map((_, i) => <g key={i} className="lab-jump" data-on={i + 1 < at || undefined}><path d={`M${x(i) + 6} 46C${x(i) + slot * 0.3} 22 ${x(i) + slot * 0.7} 22 ${x(i + 1) - 6} 46`} /><path d={`M${x(i + 1) - 13} 38l7 8-10 2`} /><text x={x(i) + slot / 2} y="20">{jump}</text></g>)}
      <line className="lab-axis" x1="0" x2={W} y1={base} y2={base} />
      {terms.map((t, i) => { const h = Math.max(2, Math.abs(t) * k); return (
        <g key={i} className="lab-term" data-on={i + 1 === at || undefined} data-neg={t < 0 || undefined} aria-pressed={i + 1 === at} aria-label={`${i + 1}º termo: ${num(t)}`} {...press(() => onPick(i + 1))}>
          <rect className="lab-term__hit" x={x(i) - slot / 2 + 2} y="56" width={slot - 4} height="254" rx="10" />
          <rect className="lab-term__bar" x={x(i) - wide / 2} y={t < 0 ? base : base - h} width={wide} height={h} rx="4" />
          <text className="lab-term__v" x={x(i)} y={t < 0 ? base - 8 : base - h - 8}>{short(t)}</text><text className="lab-term__i" x={x(i)} y="302">{i + 1}º</text>
        </g>); })}
    </svg>
  );
}
// ───────── PA e PG ─────────
export function SequenceLab() {
  const [type, setType] = React.useState<"pa" | "pg">("pa");
  const [v, setV] = React.useState({ a: 3, r: 4, q: 2, n: 8 }), [at, setAt] = React.useState(5), [seq, setSeq] = React.useState("5, 9, 13, 17");
  const par = (x: number) => (x < 0 ? `(${num(x)})` : num(x));
  const pa = type === "pa", s = pa ? v.r : v.q, term = (i: number) => (pa ? paTerm(v.a, v.r, i) : pgTerm(v.a, v.q, i));
  const all = Array.from({ length: v.n }, (_, i) => term(i + 1)), sum = pa ? paSum(v.a, v.r, v.n) : pgSum(v.a, v.q, v.n), i = Math.min(at, v.n);
  const nums = seq.split(/[;\s]+|,(?!\d)|,\s*/).filter(Boolean).map((x) => Number(x)), bad = nums.length < 3 || nums.some((x) => !Number.isFinite(x)), d = bad ? null : detect(nums);
  return (
    <>
      <div className="lab-tools"><Choice label="Tipo" value={type} onChange={setType} options={[{ id: "pa", label: "PA: soma" }, { id: "pg", label: "PG: multiplica" }]} /><Num label="1º termo" value={v.a} min={-99} max={99} onChange={(a) => setV({ ...v, a })} />{pa ? <Num label="Razão (r)" value={v.r} min={-50} max={50} onChange={(r) => setV({ ...v, r })} /> : <Num label="Razão (q)" value={v.q} min={-4} max={5} step={0.5} onChange={(q) => setV({ ...v, q })} />}<Num label="Termos (n)" value={v.n} min={3} max={12} onChange={(n) => setV({ ...v, n: Math.round(n) })} /></div>
      <Bench wide stage={<><TermChart terms={all} at={i} jump={pa ? `${v.r < 0 ? "−" : "+"}${num(Math.abs(v.r))}` : `×${num(v.q)}`} onPick={setAt} /><p className="lab-caption">{pa ? "Na PA, cada termo soma sempre o mesmo número." : "Na PG, cada termo multiplica sempre pelo mesmo número."} Toque em um termo para ver a conta.</p></>}>
        <Steps title={`Achar o ${i}º termo`}>{[`Do 1º ao ${i}º são ${i - 1} ${i === 2 ? "passo" : "passos"}.`, pa ? `Cada passo soma ${num(s)}: ${num(v.a)} + ${i - 1} × ${par(s)}.` : `Cada passo multiplica por ${num(s)}: ${num(v.a)} × ${par(s)}${sup(i - 1)}.`, `${i}º termo = ${num(term(i))}.`]}</Steps>
        <Steps title={`Somar os ${v.n} termos`}>{pa ? [`Junte as pontas: ${num(v.a)} + ${num(term(v.n))} = ${num(v.a + term(v.n))}. Todo par de pontas dá o mesmo.`, `Multiplique por ${v.n} e divida por 2: ${num(sum)}.`] : s === 1 ? [`Razão 1: todos iguais. ${num(v.a)} × ${v.n} = ${num(sum)}.`] : [`Fórmula: a₁ × (qⁿ − 1) ÷ (q − 1).`, `${num(v.a)} × (${num(s ** v.n)} − 1) ÷ (${num(s)} − 1) = ${num(sum)}.`]}</Steps>
      </Bench>
      <section className="lab-section"><h4>Descobrir o padrão de uma sequência</h4>
        <div className="lab-tools"><label className="lab-field"><span>Sequência</span><input value={seq} maxLength={80} onChange={(e) => setSeq(e.target.value)} /></label>{!d ? <Note tone="bad">Digite pelo menos 3 números inteiros, separados por vírgula.</Note> : <Note tone={d.type === "nenhuma" ? undefined : "ok"}>{d.type === "pa" ? `PA: as diferenças são todas ${num(d.step!)}. Próximo: ${num(d.next!)}.` : d.type === "pg" ? `PG: cada termo é o anterior vezes ${num(d.step!, 4)}. Próximo: ${num(d.next!, 4)}.` : d.type === "constante" ? "Sequência constante: PA de razão 0." : `Não é PA nem PG. Diferenças entre vizinhos: ${nums.slice(1).map((x, k) => num(x - nums[k]!)).join(", ")}. Procure o padrão nelas.`}</Note>}</div>
      </section>
    </>
  );
}

// ───────── Porcentagem ─────────
export function PercentLab() {
  const [tab, setTab] = React.useState<"parte" | "seguidos" | "juros" | "tres">("parte");
  return (
    <>
      <Choice label="Atividade" value={tab} onChange={setTab} options={[{ id: "parte", label: "Porcentagem" }, { id: "seguidos", label: "Aumentos e descontos" }, { id: "juros", label: "Juros" }, { id: "tres", label: "Regra de três" }]} />
      {tab === "parte" ? <Part /> : tab === "seguidos" ? <Successive /> : tab === "juros" ? <Interest /> : <Three />}
    </>
  );
}
function Part() {
  const [p, setP] = React.useState(15), [v, setV] = React.useState(240);
  return (
    <>
      <div className="lab-tools"><Num label="Porcentagem" suffix="%" value={p} max={300} onChange={setP} /><Num label="Valor" value={v} max={999999} step={10} onChange={setV} />
        <label className="lab-field" data-grow><span>Arraste para mudar</span><input className="lab-range" type="range" min={0} max={100} value={Math.min(p, 100)} onChange={(e) => setP(Number(e.target.value))} /></label></div>
      <Bench stage={
        <div className="lab-parts">
          <div className="lab-hundred" role="img" aria-label={`${num(p)} de cada 100`}>{Array.from({ length: 100 }, (_, i) => <i key={i} data-on={i < p || undefined} />)}</div>
          <div><Answer label={`${num(p)}% de ${num(v)}`}>{num((p * v) / 100)}</Answer>
            <dl className="lab-facts"><div><dt>Se aumentar {num(p)}%</dt><dd>{num(v * (1 + p / 100))}</dd></div><div><dt>Se descontar {num(p)}%</dt><dd>{num(v * (1 - p / 100))}</dd></div><div><dt>10% (de cabeça)</dt><dd>{num(v / 10)}</dd></div><div><dt>1% (de cabeça)</dt><dd>{num(v / 100)}</dd></div></dl></div>
        </div>
      }>
        <Steps>{[`${num(p)}% é ${num(p)} de cada 100: ${num(p)}/100 = ${num(p / 100, 4)}.`, `“De” vira multiplicação: ${num(p / 100, 4)} × ${num(v)} = ${num((p * v) / 100)}.`, `Para aumentar, multiplique por ${num(1 + p / 100, 4)}. Para descontar, por ${num(1 - p / 100, 4)}.`]}</Steps>
        {p > 100 && <Note>Acima de 100%, o resultado passa do valor inteiro.</Note>}
      </Bench>
    </>
  );
}
function Successive() {
  const [v, setV] = React.useState(1000), [list, setList] = React.useState([20, -20]);
  const f = factor(list), net = (f - 1) * 100;
  const prices = [v, ...list.map((_, i) => v * factor(list.slice(0, i + 1)))], top = Math.max(...prices), slot = 640 / prices.length, y = (x: number) => 206 - (x / top) * 150;
  return (
    <>
      <div className="lab-tools"><Num label="Preço inicial" value={v} min={1} max={999999} step={100} onChange={setV} />{list.map((c, i) => <Num key={i} label={`${i + 1}ª mudança`} suffix="%" min={-99} max={300} step={5} value={c} onChange={(x) => setList(list.map((y, k) => (k === i ? x : y)))} />)}<button type="button" className="lab-btn" disabled={list.length > 4} onClick={() => setList([...list, 10])}>Mais uma mudança</button><button type="button" className="lab-btn" disabled={list.length < 2} onClick={() => setList(list.slice(0, -1))}>Tirar a última</button></div>
      <Bench stage={
        <>
          <svg className="lab-draw lab-chart" viewBox="0 0 640 236" role="img" aria-label={`Preços: ${prices.map(money).join(", ")}`}>
            <line className="lab-axis" x1="0" x2="640" y1="206" y2="206" />
            {prices.map((x, i) => { const cx = slot * (i + 0.5), prev = prices[i - 1], up = prev === undefined || x >= prev; return (
              <g key={i} className="lab-step" data-dir={prev === undefined ? undefined : up ? "up" : "down"}>
                {prev !== undefined && <path className="lab-step__line" d={`M${slot * (i - 0.5) + 34} ${y(prev)}H${cx + 34}`} />}
                <rect x={cx - 34} y={y(x)} width="68" height={206 - y(x)} rx="4" />
                <text className="lab-step__v" x={cx} y={Math.min(y(x), prev === undefined ? 999 : y(prev)) - 9}>{money(x)}</text>
                <text className="lab-step__f" x={cx} y="227">{prev === undefined ? "Início" : `× ${num(1 + list[i - 1]! / 100, 4)}`}</text>
              </g>); })}
          </svg>
          <Answer label="Mudança total">{Math.abs(net) < 1e-9 ? "Nenhuma" : `${net > 0 ? "+" : "−"}${num(Math.abs(net))}%`}</Answer>
        </>
      }>
      <Steps>{["Aumento de x%: multiplique por 1 + x/100. Desconto: por 1 − x/100.", `Multiplique tudo: ${list.map((c) => num(1 + c / 100, 4)).join(" × ")} = ${num(f, 4)}.`, `Para voltar ao preço anterior, divida: ${money(v * f)} ÷ ${num(f, 4)} = ${money(v)}.`]}</Steps>
      <Note tone="bad"><strong>Erro comum:</strong> somar as porcentagens ({num(list.reduce((a, b) => a + b, 0))}%). Cada mudança incide sobre um valor diferente.</Note>
      </Bench>
    </>
  );
}
function Interest() {
  const [c, setC] = React.useState(1000), [i, setI] = React.useState(10), [t, setT] = React.useState(5);
  const rows = Array.from({ length: t + 1 }, (_, k) => [k, simpleInterest(c, i, k), compoundInterest(c, i, k)] as const), max = rows[t]![2] || 1;
  const X = (k: number) => 56 + (k / t) * 420, Y = (x: number) => 206 - ((x - c) / (max - c || 1)) * 160, line = (at: 1 | 2) => rows.map((r, k) => `${k ? "L" : "M"}${X(k)} ${Y(r[at])}`).join(""), gap = Math.max(22, Y(rows[t]![1]) - Y(rows[t]![2]));
  return (
    <>
      <div className="lab-tools"><Num label="Capital" value={c} min={1} max={999999} step={100} onChange={setC} /><Num label="Taxa por mês" suffix="%" value={i} max={50} onChange={setI} /><Num label="Meses" value={t} min={1} max={12} onChange={(x) => setT(Math.round(x))} /></div>
      <Bench stage={
        <>
          <svg className="lab-draw lab-chart" viewBox="0 0 640 246" role="img" aria-label={`Em ${t} meses: simples ${money(rows[t]![1])}, compostos ${money(rows[t]![2])}`}>
            {[0, 0.5, 1].map((g) => <line key={g} className="lab-grid" x1="56" x2="476" y1={206 - g * 160} y2={206 - g * 160} />)}
            <path className="lab-gap" d={`${line(2)}L${[...rows].reverse().map((r) => `${X(r[0])} ${Y(r[1])}`).join("L")}Z`} />
            <path className="lab-line" data-k="a" d={line(1)} /><path className="lab-line" data-k="b" d={line(2)} />
            {rows.map((r, k) => <g key={k}><circle className="lab-dot" data-k="a" cx={X(k)} cy={Y(r[1])} r="4" /><circle className="lab-dot" data-k="b" cx={X(k)} cy={Y(r[2])} r="4" /><text className="lab-term__i" x={X(k)} y="230">{k}</text></g>)}
            <text className="lab-end" data-k="b" x="488" y={Y(rows[t]![2]) + 5}>{money(rows[t]![2])}</text><text className="lab-end" data-k="a" x="488" y={Y(rows[t]![2]) + gap + 5}>{money(rows[t]![1])}</text>
          </svg>
          <p className="lab-legend"><span data-k="a">Juros simples</span><span data-k="b">Juros compostos</span><span data-k="n">Meses, a partir de {money(c)}</span></p>
          <Note>{t === 1 ? "No primeiro mês os dois são iguais." : `Diferença: ${money(rows[t]![2] - rows[t]![1])}. São os juros sobre os juros.`} Taxa e tempo precisam estar na mesma unidade.</Note>
        </>
      }>
        <Steps title="Simples: J = C × i × t">{[`Todo mês rende sobre o capital: ${money((c * i) / 100)}.`, `Em ${t} ${t === 1 ? "mês" : "meses"}: ${money((c * i) / 100)} × ${t} = ${money(rows[t]![1] - c)} de juros.`, `Total: ${money(rows[t]![1])}.`]}</Steps>
        <Steps title="Compostos: M = C × (1 + i)ᵗ">{[`Todo mês multiplica o que já tem por ${num(1 + i / 100, 4)}.`, `${money(c)} × ${num(1 + i / 100, 4)}${sup(t)} = ${money(rows[t]![2])}.`]}</Steps>
      </Bench>
    </>
  );
}
const START: Magnitude[] = [{ name: "Servidores", from: 6, to: 4, inverse: true }];
function Three() {
  const [x, setX] = React.useState(10), [unit, setUnit] = React.useState("Dias"), [list, setList] = React.useState(START);
  const set = (i: number, g: Partial<Magnitude>) => setList(list.map((y, k) => (k === i ? { ...y, ...g } : y)));
  const out = ruleOfThree(x, list);
  const Way = ({ from, to }: { from: number; to: number }) => (to > from ? <ArrowUp aria-label="aumenta" data-dir="up" /> : to < from ? <ArrowDown aria-label="diminui" data-dir="down" /> : <Minus aria-label="não muda" />);
  return (
    <Bench wide stage={
      <>
        <div className="lab-magn">
          {list.map((g, i) => (
            <div key={i}>
              <input aria-label={`Nome da grandeza ${i + 1}`} value={g.name} maxLength={24} onChange={(e) => set(i, { name: e.target.value })} />
              <Num label="Era" value={g.from} min={0.1} max={99999} onChange={(v) => set(i, { from: v })} /><Way from={g.from} to={g.to} /><Num label="Passou a" value={g.to} min={0.1} max={99999} onChange={(v) => set(i, { to: v })} />
              <Choice label={`Relação de ${g.name}`} value={g.inverse ? "inv" : "dir"} onChange={(v) => set(i, { inverse: v === "inv" })} options={[{ id: "dir", label: "Direta" }, { id: "inv", label: "Inversa" }]} />
            </div>
          ))}
          <div data-x><input aria-label="O que se procura" value={unit} maxLength={24} onChange={(e) => setUnit(e.target.value)} /><Num label="Era" value={x} min={0.1} max={99999} onChange={setX} /><Way from={x} to={out} /><div className="lab-num"><label>Vai a</label><output>{num(out)}</output></div><small>O que se procura</small></div>
        </div>
        <div className="lab-actions"><button type="button" className="lab-btn" disabled={list.length > 2} onClick={() => setList([...list, { name: list.length === 1 ? "Horas por dia" : "Processos", from: list.length === 1 ? 8 : 100, to: list.length === 1 ? 6 : 150, inverse: list.length === 1 }])}>Mais uma grandeza</button><button type="button" className="lab-btn" disabled={list.length < 2} onClick={() => setList(list.slice(0, -1))}>Tirar a última</button></div>
        <p className="lab-caption">Na inversa, as setas apontam para lados opostos. Exemplo: menos servidores, mais dias.</p>
      </>
    }>
      <Steps>{[...list.map((g) => `${g.name || "Grandeza"} ${g.to === g.from ? "não mudou" : `${g.to > g.from ? "aumentou" : "diminuiu"} de ${num(g.from)} para ${num(g.to)}`}. Relação ${g.inverse ? "inversa: vire a fração" : "direta: mantenha a fração"}, ${g.inverse ? `${num(g.from)}/${num(g.to)}` : `${num(g.to)}/${num(g.from)}`}.`), `Multiplique: ${num(x)} × ${list.map((g) => (g.inverse ? `${num(g.from)}/${num(g.to)}` : `${num(g.to)}/${num(g.from)}`)).join(" × ")} = ${num(out)}.`]}</Steps>
      <Note>Para saber se é direta ou inversa, pergunte: se esta grandeza aumentar, “{unit || "o que se procura"}” aumenta (direta) ou diminui (inversa)?</Note>
    </Bench>
  );
}
