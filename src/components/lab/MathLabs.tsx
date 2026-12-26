import * as React from "react";
import { arranjo, combinacao, compoundInterest, detect, factor, fat, frac, fracText, minus, money, num, paSum, paTerm, pct, permutaRepetida, pgSum, pgTerm, REGION_NAME, regionsOf, ruleOfThree, same, SET_OPS, simpleInterest, solveVenn, times, type Magnitude, type SetOp } from "@/lib/lab/math";
import { Choice, Fr, Note, Num, Steps } from "./parts";

const sup = (n: number) => String(n).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]!);

// ───────── Conjuntos ─────────
const CIRCLES = { 2: [[155, 120, 88], [265, 120, 88]], 3: [[160, 108, 82], [260, 108, 82], [210, 190, 82]] } as const;
const SPOT: Record<2 | 3, [number, number][]> = {
  2: [[38, 218], [112, 126], [308, 126], [210, 126]],
  3: [[38, 268], [118, 92], [302, 92], [210, 82], [210, 238], [152, 164], [268, 164], [210, 142]],
};
function Venn({ sets, on, onToggle, labels, marks }: { sets: 2 | 3; on: number[]; onToggle?: ((r: number) => void) | undefined; labels?: (string | number)[] | undefined; marks?: { ok: number[]; bad: number[] } | undefined }) {
  const id = React.useId().replace(/[^a-z0-9]/gi, ""), circles = CIRCLES[sets], h = sets === 2 ? 236 : 286;
  const click = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onToggle) return;
    const m = e.currentTarget.getScreenCTM();
    if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    onToggle(circles.reduce((r, [x, y, rad], i) => (Math.hypot(p.x - x, p.y - y) <= rad ? r | (1 << i) : r), 0));
  };
  return (
    <svg className="lab-venn" viewBox={`0 0 420 ${h}`} onClick={click} data-live={!!onToggle || undefined} role="img" aria-label={`Diagrama com ${sets} conjuntos. Pintado: ${on.length ? on.map((r) => REGION_NAME[sets][r]).join(", ") : "nada"}`}>
      <defs>
        {circles.map(([x, y, r], i) => <clipPath key={i} id={`${id}c${i}`}><circle cx={x} cy={y} r={r} /></clipPath>)}
        {circles.map(([x, y, r], i) => <mask key={i} id={`${id}m${i}`}><rect width="420" height={h} fill="#fff" /><circle cx={x} cy={y} r={r} fill="#000" /></mask>)}
      </defs>
      <rect className="lab-venn__all" x="2" y="2" width="416" height={h - 4} rx="10" />
      {on.map((r) => circles.reduce<React.ReactElement>((inner, _, i) => (r & (1 << i) ? <g clipPath={`url(#${id}c${i})`}>{inner}</g> : <g mask={`url(#${id}m${i})`}>{inner}</g>),
        <rect className="lab-venn__fill" data-mark={marks?.bad.includes(r) ? "bad" : marks?.ok.includes(r) ? "ok" : undefined} x="2" y="2" width="416" height={h - 4} rx="10" />)).map((g, i) => <React.Fragment key={on[i]}>{g}</React.Fragment>)}
      {circles.map(([x, y, r], i) => <circle key={i} className="lab-venn__ring" cx={x} cy={y} r={r} />)}
      <text className="lab-venn__name" x={sets === 2 ? 72 : 82} y={sets === 2 ? 38 : 32}>A</text><text className="lab-venn__name" x={sets === 2 ? 348 : 338} y={sets === 2 ? 38 : 32}>B</text>
      {sets === 3 && <text className="lab-venn__name" x="304" y="250">C</text>}
      {labels?.map((l, r) => <text key={r} className="lab-venn__n" x={SPOT[sets][r]![0]} y={SPOT[sets][r]![1]}>{l}</text>)}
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
  return (
    <>
      <Choice label="Operação" value={id} onChange={setId} options={SET_OPS.map((o) => ({ id: o.id, label: o.label }))} />
      <div className="lab-two">
        <Venn sets={op.sets} on={regionsOf(op)} />
        <div>
          <h4>{op.label}</h4><p>{op.words}</p>
          <div className="lab-setin">
            {([["A", a, setA], ["B", b, setB], ...(op.sets === 3 ? [["C", c, setC] as const] : [])] as const).map(([n, v, set]) => <label key={n}><b>{n} =</b><input value={v} maxLength={60} onChange={(e) => set(e.target.value)} /></label>)}
          </div>
          <p className="lab-result" aria-live="polite">{op.label} = {out.length ? `{${out.join(", ")}}` : "∅ (vazio)"}</p>
          <p>Universo usado: {`{${all.join(", ")}}`}. O 8 e o 9 ficam de fora, para o complementar aparecer.</p>
        </div>
      </div>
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
  return (
    <>
      <p className="lab-practice__ask">Pinte: <strong>{op.label}</strong></p>
      <div className="lab-two">
        <Venn sets={op.sets} on={on} onToggle={toggle} marks={checked ? { ok: on.filter((r) => right.includes(r)), bad: on.filter((r) => !right.includes(r)) } : undefined} />
        <div>
          <p>Toque nas partes do desenho ou use a lista:</p>
          <div className="lab-choice" role="group" aria-label="Partes do diagrama">{names.map((n, r) => <button key={n} type="button" aria-pressed={on.includes(r)} onClick={() => toggle(r)}>{n}</button>)}</div>
          <div className="lab-actions"><button type="button" className="lab-main" onClick={() => setChecked(true)}>Conferir</button><button type="button" onClick={() => { setAt((at + 1 + Math.floor(Math.random() * (SET_OPS.length - 1))) % SET_OPS.length); setOn([]); setChecked(false); }}>Outra operação</button></div>
          {checked && <Note tone={ok ? "ok" : "bad"}>{ok ? "Certo. " : `Ainda não. ${right.filter((r) => !on.includes(r)).length ? `Falta pintar: ${right.filter((r) => !on.includes(r)).map((r) => names[r]).join(", ")}. ` : ""}${on.some((r) => !right.includes(r)) ? `Sobrou: ${on.filter((r) => !right.includes(r)).map((r) => names[r]).join(", ")}. ` : ""}`}{op.words}</Note>}
        </div>
      </div>
    </>
  );
}
function VennProblem() {
  const [sets, setSets] = React.useState<"2" | "3">("2");
  const [v, setV] = React.useState({ total: 100, a: 60, b: 50, c: 30, ab: 25, ac: 12, bc: 10, abc: 6 });
  const n = sets === "2" ? 2 : 3, s = solveVenn(v, n), r = s.regions;
  const field = (k: keyof typeof v, label: string) => <Num key={k} label={label} value={v[k]} onChange={(x) => setV({ ...v, [k]: Math.round(x) })} max={9999} />;
  return (
    <>
      <Choice label="Quantidade de conjuntos" value={sets} onChange={setSets} options={[{ id: "2", label: "2 conjuntos" }, { id: "3", label: "3 conjuntos" }]} />
      <p>Digite os números do enunciado. “Gostam de A” inclui quem também gosta dos outros.</p>
      <div className="lab-fields">{field("total", "Total")}{field("a", "A")}{field("b", "B")}{n === 3 && field("c", "C")}{field("ab", "A e B")}{n === 3 && <>{field("ac", "A e C")}{field("bc", "B e C")}{field("abc", "A, B e C")}</>}</div>
      <div className="lab-two">
        <Venn sets={n} on={r.map((x, i) => (x < 0 ? i : -1)).filter((i) => i >= 0)} labels={r} marks={{ ok: [], bad: r.map((_, i) => i) }} />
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
      </div>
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
      <div className="lab-fields"><Num label="Total" value={v.total} min={1} max={100} onChange={(x) => setV({ ...v, total: Math.round(x) })} /><Num label="Evento A" value={v.a} max={100} onChange={(x) => setV({ ...v, a: Math.round(x) })} /><Num label="Evento B" value={v.b} max={100} onChange={(x) => setV({ ...v, b: Math.round(x) })} /><Num label="A e B" value={v.ab} max={100} onChange={(x) => setV({ ...v, ab: Math.round(x) })} /></div>
      <Choice label="Pergunta" value={q} onChange={setQ} options={[{ id: "ou", label: "A ou B" }, { id: "e", label: "A e B" }, { id: "dado", label: "A, sabendo que B" }, { id: "ind", label: "São independentes?" }]} />
      {!ok ? <Note tone="bad">Estes números não fecham: a parte comum não pode passar de A nem de B, e tudo precisa caber no total.</Note> : (
        <div className="lab-two">
          <div>
            <div className="lab-dots" role="img" aria-label={`${v.total} casos: ${onlyA} só A, ${v.ab} nos dois, ${onlyB} só B e ${none} em nenhum`}>{cells.map((k, i) => <i key={i} data-k={k} data-lit={lit(k) || undefined} data-out={out(k) || undefined} />)}</div>
            <p className="lab-legend"><span data-k="a">Só A: {onlyA}</span><span data-k="ab">A e B: {v.ab}</span><span data-k="b">Só B: {onlyB}</span><span data-k="n">Nenhum: {none}</span></p>
          </div>
          <div aria-live="polite">
            {q === "ou" && <><p className="lab-eq">P(A ∪ B) = <Fr n={`${v.a} + ${v.b} − ${v.ab}`} d={v.total} /> = {fracText(frac(v.a + v.b - v.ab, v.total))} = {pct(frac(v.a + v.b - v.ab, v.total))}</p>
              <Steps>{[`Some os dois eventos: ${v.a} + ${v.b} = ${v.a + v.b}.`, v.ab ? `Os ${v.ab} que estão nos dois foram contados duas vezes. Tire uma: ${v.a + v.b - v.ab}.` : "Não há casos em comum: os eventos são mutuamente exclusivos, e basta somar.", `Divida pelo total: ${v.total}.`]}</Steps></>}
            {q === "e" && <><p className="lab-eq">P(A ∩ B) = <Fr n={v.ab} d={v.total} /> = {fracText(pab)} = {pct(pab)}</p><Steps>{["Conte só quem está nos dois ao mesmo tempo.", `São ${v.ab} em ${v.total}.`]}</Steps></>}
            {q === "dado" && (v.b ? <><p className="lab-eq">P(A | B) = <Fr n={v.ab} d={v.b} /> = {fracText(frac(v.ab, v.b))} = {pct(frac(v.ab, v.b))}</p><Steps>{[`“Sabendo que B” elimina todos os que não estão em B. O total cai de ${v.total} para ${v.b}.`, `Dentro de B, ${v.ab} também estão em A.`]}</Steps><Note tone="bad"><strong>Erro comum:</strong> continuar dividindo por {v.total}.</Note></> : <Note tone="bad">Com B vazio, não dá para calcular “sabendo que B”.</Note>)}
            {q === "ind" && <><p className="lab-eq">P(A) × P(B) = {fracText(pa)} × {fracText(pb)} = {fracText(prod)}</p><p className="lab-eq">P(A ∩ B) = {fracText(pab)}</p><Note tone={ind ? "ok" : "bad"}>{ind ? "Os dois valores são iguais: são independentes. Saber que B aconteceu não muda a chance de A." : "Os valores são diferentes: não são independentes. Saber que B aconteceu muda a chance de A."}</Note><p>Para testar, tente total 40, A 20, B 16 e A e B 8.</p></>}
          </div>
        </div>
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
  return (
    <>
      <div className="lab-fields"><Num label="Vermelhas" value={red} min={1} max={12} onChange={(x) => setRed(Math.round(x))} /><Num label="Azuis" value={blue} min={1} max={12} onChange={(x) => setBlue(Math.round(x))} /></div>
      <Choice label="Reposição" value={back} onChange={setBack} options={[{ id: "sem", label: "Sem devolver a bola" }, { id: "com", label: "Devolvendo a bola" }]} />
      <div className="lab-urn" role="img" aria-label={`Urna com ${red} vermelhas e ${blue} azuis`}>{Array.from({ length: all }, (_, i) => <i key={i} data-c={i < red ? "V" : "A"} />)}</div>
      <p>Toque em um caminho:</p>
      <div className="lab-tree">{["VV", "VA", "AV", "AA"].map((x) => { const y = second(x[0]!, x[1]!); return (
        <button key={x} type="button" aria-pressed={x === path} onClick={() => setPath(x)}>
          <span><i data-c={x[0]} /> <Fr n={x[0] === "V" ? red : blue} d={all} /></span><em>×</em><span><i data-c={x[1]} /> <Fr n={y.n} d={y.d} /></span><em>=</em><strong>{fracText(p(x))}<small>{pct(p(x))}</small></strong>
        </button>); })}</div>
      <div className="lab-two">
        <Steps>{[`1ª bola ${name(path[0]!)}: ${path[0] === "V" ? red : blue} em ${all}.`, back === "com" ? "A bola voltou: a urna fica igual. Os sorteios são independentes." : `A bola não voltou: sobram ${all - 1}${path[0] === path[1] ? `, e uma ${name(path[0]!)} a menos` : ""}.`, `2ª bola ${name(path[1]!)}: ${s.n} em ${s.d}.`, `“E depois” multiplica: ${fracText(p(path))}.`]}</Steps>
        <div><h4>Perguntas de prova</h4>
          <p><strong>Uma de cada cor, em qualquer ordem:</strong> some os dois caminhos. {fracText(p("VA"))} + {fracText(p("AV"))} = {fracText(frac(p("VA").n * p("AV").d + p("AV").n * p("VA").d, p("VA").d * p("AV").d))}</p>
          <p><strong>Pelo menos uma vermelha:</strong> 1 menos “nenhuma vermelha”. 1 − {fracText(p("AA"))} = {fracText(one)} = {pct(one)}</p></div>
      </div>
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
      <div className="lab-fields"><Num label="n" value={n} min={0} max={12} onChange={(x) => setN(Math.round(x))} /><Num label="Dividir por k!" value={cut} min={0} max={n} onChange={(x) => setK(Math.round(x))} /></div>
      <p className="lab-eq">{n}! = {n ? top.join(" × ") : ""}{n > 1 ? " = " : n ? "" : ""}{n === 1 ? "" : num(fat(n))}</p>
      {n < 2 && <Note>Por definição, 0! = 1 e 1! = 1.</Note>}
      <h4>Simplificar {n}! ÷ {cut}!</h4>
      <div className="lab-cancel" aria-label={`Sobra ${num(fat(n) / fat(cut))}`}>
        <div>{(n ? top : [1]).map((x) => <span key={x} data-cut={x <= cut || undefined}>{x}</span>)}</div>
        <div>{(cut ? Array.from({ length: cut }, (_, i) => cut - i) : [1]).map((x) => <span key={x} data-cut={cut > 0 || undefined}>{x}</span>)}</div>
      </div>
      <Steps>{[`Abra o maior e pare quando chegar em ${cut}!.`, "O que aparece em cima e embaixo se cancela.", n === cut ? "Tudo se cancela: sobra 1." : `Sobra ${top.filter((x) => x > cut).join(" × ")} = ${num(fat(n) / fat(cut))}.`]}</Steps>
      <Note tone="bad"><strong>Erro comum:</strong> {n}! ÷ {cut}! não é ({n} ÷ {cut})!. Também não some: 3! + 2! é 8, e 5! é 120.</Note>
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
      <div className="lab-fields"><Num label="Tenho (n)" value={n} min={1} max={20} onChange={(x) => setN(Math.round(x))} /><Num label="Escolho (k)" value={p} min={1} max={Math.min(n, 10)} onChange={(x) => setK(Math.round(x))} /></div>
      <div className="lab-questions">
        <div><p>Trocar a ordem muda o resultado?</p><Choice label="A ordem importa" value={order} onChange={setOrder} options={[{ id: "sim", label: "Muda (senha, fila, pódio)" }, { id: "nao", label: "Não muda (equipe, comissão)" }]} /></div>
        {ordered && <div><p>Pode repetir?</p><Choice label="Repetição" value={rep} onChange={setRep} options={[{ id: "nao", label: "Não" }, { id: "sim", label: "Sim" }]} /></div>}
      </div>
      <div className="lab-answer" aria-live="polite"><span>{kind}</span><strong>{num(total)}</strong></div>
      <Steps>{ordered && rep === "sim" ? [`São ${p} posições, e cada uma tem ${n} opções.`, `${Array.from({ length: p }, () => n).join(" × ")} = ${num(total)}.`]
        : ordered ? [`1ª posição: ${n} opções. A cada escolha, sobra uma a menos.`, `${prod(n, p)} = ${num(total)}.`, p === n ? `Usou todos: é ${n}!.` : `Na fórmula: ${n}! ÷ (${n} − ${p})!.`]
        : [`Finja que a ordem importa: ${prod(n, p)} = ${num(arranjo(n, p))}.`, `Cada grupo de ${p} foi contado ${num(fat(p))} vezes (${p}! ordens). Divida: ${num(arranjo(n, p))} ÷ ${num(fat(p))}.`, `Resultado: ${num(total)}. Na fórmula: ${n}! ÷ (${p}! × ${n - p}!).`]}</Steps>
    </>
  );
}
function Anagram() {
  const [w, setW] = React.useState("ARARA");
  const word = w.toUpperCase().replace(/[^\p{L}]/gu, "").slice(0, 14), p = permutaRepetida(word), tone = new Map(p.repeats.map(([l], i) => [l, i + 1]));
  return (
    <>
      <label className="lab-word">Palavra<input value={w} maxLength={14} onChange={(e) => setW(e.target.value)} /></label>
      {!word ? <Note tone="bad">Digite uma palavra.</Note> : <>
        <div className="lab-letters">{[...word].map((l, i) => <span key={i} data-r={tone.get(l)}>{l}</span>)}</div>
        <div className="lab-answer" aria-live="polite"><span>Anagramas</span><strong>{num(p.total)}</strong></div>
        <Steps>{[`${p.n} letras: ${p.n}! = ${num(fat(p.n))}.`, p.repeats.length ? `${p.repeats.map(([l, n]) => `${l} aparece ${n} vezes`).join(" e ")}. Trocar letras iguais não cria palavra nova.` : "Nenhuma letra repetida: não há o que dividir.", p.repeats.length ? `Divida por ${p.repeats.map(([, n]) => `${n}!`).join(" × ")}: ${num(p.total)}.` : ""]}</Steps>
      </>}
    </>
  );
}

// ───────── PA e PG ─────────
export function SequenceLab() {
  const [type, setType] = React.useState<"pa" | "pg">("pa");
  const [v, setV] = React.useState({ a: 3, r: 4, q: 2, n: 8 }), [at, setAt] = React.useState(5), [seq, setSeq] = React.useState("5, 9, 13, 17");
  const par = (x: number) => (x < 0 ? `(${num(x)})` : num(x));
  const pa = type === "pa", s = pa ? v.r : v.q, term = (i: number) => (pa ? paTerm(v.a, v.r, i) : pgTerm(v.a, v.q, i));
  const all = Array.from({ length: v.n }, (_, i) => term(i + 1)), max = Math.max(...all.map(Math.abs), 1), sum = pa ? paSum(v.a, v.r, v.n) : pgSum(v.a, v.q, v.n), i = Math.min(at, v.n);
  const nums = seq.split(/[;\s]+|,(?!\d)|,\s*/).filter(Boolean).map((x) => Number(x)), bad = nums.length < 3 || nums.some((x) => !Number.isFinite(x)), d = bad ? null : detect(nums);
  return (
    <>
      <Choice label="Tipo" value={type} onChange={setType} options={[{ id: "pa", label: "PA: soma sempre o mesmo" }, { id: "pg", label: "PG: multiplica sempre pelo mesmo" }]} />
      <div className="lab-fields"><Num label="1º termo" value={v.a} min={-99} max={99} onChange={(a) => setV({ ...v, a })} />{pa ? <Num label="Razão (r)" value={v.r} min={-50} max={50} onChange={(r) => setV({ ...v, r })} /> : <Num label="Razão (q)" value={v.q} min={-4} max={5} step={0.5} onChange={(q) => setV({ ...v, q })} />}<Num label="Termos (n)" value={v.n} min={3} max={12} onChange={(n) => setV({ ...v, n: Math.round(n) })} /></div>
      <div className="lab-bars" role="group" aria-label="Termos da sequência">{all.map((x, k) => <button key={k} type="button" aria-pressed={k + 1 === i} data-neg={x < 0 || undefined} aria-label={`${k + 1}º termo: ${num(x)}`} onClick={() => setAt(k + 1)}><span>{num(x)}</span><i style={{ height: `${Math.max(2, (Math.abs(x) / max) * 100)}%` }} /><small>{k + 1}º</small></button>)}</div>
      <div className="lab-two" aria-live="polite">
        <Steps title={`Achar o ${i}º termo`}>{[`Do 1º ao ${i}º são ${i - 1} ${i === 2 ? "passo" : "passos"}.`, pa ? `Cada passo soma ${num(s)}: ${num(v.a)} + ${i - 1} × ${par(s)}.` : `Cada passo multiplica por ${num(s)}: ${num(v.a)} × ${par(s)}${sup(i - 1)}.`, `${i}º termo = ${num(term(i))}.`]}</Steps>
        <Steps title={`Somar os ${v.n} termos`}>{pa ? [`Junte as pontas: ${num(v.a)} + ${num(term(v.n))} = ${num(v.a + term(v.n))}. Todo par de pontas dá o mesmo.`, `Multiplique por ${v.n} e divida por 2: ${num(sum)}.`] : s === 1 ? [`Razão 1: todos iguais. ${num(v.a)} × ${v.n} = ${num(sum)}.`] : [`Fórmula: a₁ × (qⁿ − 1) ÷ (q − 1).`, `${num(v.a)} × (${num(s ** v.n)} − 1) ÷ (${num(s)} − 1) = ${num(sum)}.`]}</Steps>
      </div>
      <h4>Descobrir o padrão</h4>
      <label className="lab-word">Sequência<input value={seq} maxLength={80} onChange={(e) => setSeq(e.target.value)} /></label>
      {!d ? <Note tone="bad">Digite pelo menos 3 números inteiros, separados por vírgula.</Note> : <Note tone={d.type === "nenhuma" ? undefined : "ok"}>{d.type === "pa" ? `PA: as diferenças são todas ${num(d.step!)}. Próximo: ${num(d.next!)}.` : d.type === "pg" ? `PG: cada termo é o anterior vezes ${num(d.step!, 4)}. Próximo: ${num(d.next!, 4)}.` : d.type === "constante" ? "Sequência constante: PA de razão 0." : `Não é PA nem PG. Diferenças entre vizinhos: ${nums.slice(1).map((x, k) => num(x - nums[k]!)).join(", ")}. Procure o padrão nelas.`}</Note>}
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
      <div className="lab-fields"><Num label="Porcentagem" suffix="%" value={p} max={300} onChange={setP} /><Num label="Valor" value={v} max={999999} step={10} onChange={setV} /></div>
      <input className="lab-range" type="range" min={0} max={100} value={Math.min(p, 100)} aria-label="Porcentagem" onChange={(e) => setP(Number(e.target.value))} />
      <div className="lab-hundred" role="img" aria-label={`${num(p)} de cada 100`}>{Array.from({ length: 100 }, (_, i) => <i key={i} data-on={i < p || undefined} />)}</div>
      <div className="lab-answer" aria-live="polite"><span>{num(p)}% de {num(v)}</span><strong>{num((p * v) / 100)}</strong></div>
      <Steps>{[`${num(p)}% é ${num(p)} de cada 100: ${num(p)}/100 = ${num(p / 100, 4)}.`, `“De” vira multiplicação: ${num(p / 100, 4)} × ${num(v)} = ${num((p * v) / 100)}.`, `De cabeça: 10% de ${num(v)} é ${num(v / 10)}, e 1% é ${num(v / 100)}.`, `Se aumentar ${num(p)}%: ${num(v * (1 + p / 100))}. Se descontar: ${num(v * (1 - p / 100))}.`]}</Steps>
    </>
  );
}
function Successive() {
  const [v, setV] = React.useState(1000), [list, setList] = React.useState([20, -20]);
  const f = factor(list), net = (f - 1) * 100;
  return (
    <>
      <div className="lab-fields"><Num label="Preço inicial" value={v} min={1} max={999999} step={100} onChange={setV} />{list.map((c, i) => <Num key={i} label={`${i + 1}ª mudança`} suffix="%" min={-99} max={300} step={5} value={c} onChange={(x) => setList(list.map((y, k) => (k === i ? x : y)))} />)}</div>
      <div className="lab-actions"><button type="button" disabled={list.length > 4} onClick={() => setList([...list, 10])}>Mais uma mudança</button><button type="button" disabled={list.length < 2} onClick={() => setList(list.slice(0, -1))}>Tirar a última</button></div>
      <div className="lab-chain">{[v, ...list.map((_, i) => v * factor(list.slice(0, i + 1)))].map((x, i) => <React.Fragment key={i}>{i > 0 && <em>× {num(1 + list[i - 1]! / 100, 4)}</em>}<span>{money(x)}</span></React.Fragment>)}</div>
      <div className="lab-answer" aria-live="polite"><span>Mudança total</span><strong>{Math.abs(net) < 1e-9 ? "Nenhuma" : `${net > 0 ? "+" : "−"}${num(Math.abs(net))}%`}</strong></div>
      <Steps>{["Aumento de x%: multiplique por 1 + x/100. Desconto: por 1 − x/100.", `Multiplique tudo: ${list.map((c) => num(1 + c / 100, 4)).join(" × ")} = ${num(f, 4)}.`, `Para voltar ao preço anterior, divida: ${money(v * f)} ÷ ${num(f, 4)} = ${money(v)}.`]}</Steps>
      <Note tone="bad"><strong>Erro comum:</strong> somar as porcentagens ({num(list.reduce((a, b) => a + b, 0))}%). Cada mudança incide sobre um valor diferente.</Note>
    </>
  );
}
function Interest() {
  const [c, setC] = React.useState(1000), [i, setI] = React.useState(10), [t, setT] = React.useState(5);
  const rows = Array.from({ length: t + 1 }, (_, k) => [k, simpleInterest(c, i, k), compoundInterest(c, i, k)] as const), max = rows[t]![2] || 1;
  return (
    <>
      <div className="lab-fields"><Num label="Capital" value={c} min={1} max={999999} step={100} onChange={setC} /><Num label="Taxa por mês" suffix="%" value={i} max={50} onChange={setI} /><Num label="Meses" value={t} min={1} max={12} onChange={(x) => setT(Math.round(x))} /></div>
      <p className="lab-legend"><span data-k="a">Simples</span><span data-k="b">Compostos</span></p>
      <div className="lab-growth" role="img" aria-label={`Em ${t} meses: simples ${money(rows[t]![1])}, compostos ${money(rows[t]![2])}`}>{rows.map(([k, s, m]) => <div key={k}><span><i data-k="a" style={{ height: `${(s / max) * 100}%` }} /><i data-k="b" style={{ height: `${(m / max) * 100}%` }} /></span><small>{k}</small></div>)}</div>
      <div className="lab-two">
        <div><div className="lab-answer"><span>Juros simples</span><strong>{money(rows[t]![1])}</strong></div><Steps>{[`Todo mês rende sobre o capital: ${money((c * i) / 100)}.`, `Em ${t} ${t === 1 ? "mês" : "meses"}: ${money((c * i) / 100)} × ${t} = ${money(rows[t]![1] - c)} de juros.`, "J = C × i × t."]}</Steps></div>
        <div><div className="lab-answer"><span>Juros compostos</span><strong>{money(rows[t]![2])}</strong></div><Steps>{[`Todo mês multiplica o que já tem por ${num(1 + i / 100, 4)}.`, `${money(c)} × ${num(1 + i / 100, 4)}${sup(t)} = ${money(rows[t]![2])}.`, "M = C × (1 + i)ᵗ."]}</Steps></div>
      </div>
      <Note>{t === 1 ? "No primeiro mês os dois são iguais." : `Diferença: ${money(rows[t]![2] - rows[t]![1])}. São os juros sobre os juros.`} Taxa e tempo precisam estar na mesma unidade.</Note>
    </>
  );
}
const START: Magnitude[] = [{ name: "Servidores", from: 6, to: 4, inverse: true }];
function Three() {
  const [x, setX] = React.useState(10), [unit, setUnit] = React.useState("Dias"), [list, setList] = React.useState(START);
  const set = (i: number, g: Partial<Magnitude>) => setList(list.map((y, k) => (k === i ? { ...y, ...g } : y)));
  const out = ruleOfThree(x, list);
  return (
    <>
      <p>Exemplo: 6 servidores fazem um serviço em 10 dias. Em quantos dias 4 servidores fazem?</p>
      {list.map((g, i) => (
        <div key={i} className="lab-three">
          <label>Grandeza<input value={g.name} maxLength={24} onChange={(e) => set(i, { name: e.target.value })} /></label>
          <Num label="Era" value={g.from} min={0.1} max={99999} onChange={(v) => set(i, { from: v })} /><Num label="Passou a" value={g.to} min={0.1} max={99999} onChange={(v) => set(i, { to: v })} />
          <Choice label={`Relação de ${g.name}`} value={g.inverse ? "inv" : "dir"} onChange={(v) => set(i, { inverse: v === "inv" })} options={[{ id: "dir", label: "Direta" }, { id: "inv", label: "Inversa" }]} />
        </div>
      ))}
      <div className="lab-three"><label>O que se procura<input value={unit} maxLength={24} onChange={(e) => setUnit(e.target.value)} /></label><Num label="Era" value={x} min={0.1} max={99999} onChange={setX} /></div>
      <div className="lab-actions"><button type="button" disabled={list.length > 2} onClick={() => setList([...list, { name: list.length === 1 ? "Horas por dia" : "Processos", from: list.length === 1 ? 8 : 100, to: list.length === 1 ? 6 : 150, inverse: list.length === 1 }])}>Mais uma grandeza (composta)</button><button type="button" disabled={list.length < 2} onClick={() => setList(list.slice(0, -1))}>Tirar a última</button></div>
      <div className="lab-answer" aria-live="polite"><span>{unit || "Resultado"}</span><strong>{num(out)}</strong></div>
      <Steps>{[...list.map((g) => `${g.name || "Grandeza"} ${g.to === g.from ? "não mudou" : `${g.to > g.from ? "aumentou" : "diminuiu"} de ${num(g.from)} para ${num(g.to)}`}. Relação ${g.inverse ? "inversa: vire a fração" : "direta: mantenha a fração"}, ${g.inverse ? `${num(g.from)}/${num(g.to)}` : `${num(g.to)}/${num(g.from)}`}.`), `Multiplique: ${num(x)} × ${list.map((g) => (g.inverse ? `${num(g.from)}/${num(g.to)}` : `${num(g.to)}/${num(g.from)}`)).join(" × ")} = ${num(out)}.`]}</Steps>
      <Note>Para saber se é direta ou inversa, pergunte: se esta grandeza aumentar, “{unit || "o que se procura"}” aumenta (direta) ou diminui (inversa)?</Note>
    </>
  );
}
