import json,re
from parse import parse
GAB={int(k):v for k,v in json.load(open("/tmp/pcro/gab.json")).items()}
def subj(n):
    return ("Língua Portuguesa" if n<=15 else "Raciocínio Lógico" if n<=20 else "História e Geografia de Rondônia" if n<=30 else
     "Estatística" if n<=35 else "Informática" if n<=45 else "Administração" if n<=55 else "Contabilidade" if n<=65 else
     "Direito Penal e Processual Penal" if n<=75 else "Direito Constitucional" if n<=85 else "Direito Administrativo" if n<=95 else "Medicina Legal")
def split_opts(lines):
    # lines: list of str. find options from the end
    idx={}
    pos=len(lines)
    for L in "EDCBA":
        found=None
        for i in range(pos-1,-1,-1):
            if re.match(rf"^{L}\s+\S",lines[i]) or (L=="A" and False): found=i;break
        if found is None: return None
        idx[L]=found;pos=found
    stem="\n".join(lines[:idx["A"]]).strip()
    opts={}
    order="ABCDE"
    for k,L in enumerate(order):
        end=idx[order[k+1]] if k<4 else len(lines)
        txt=" ".join(lines[idx[L]:end]); txt=re.sub(rf"^{L}\s+","",txt)
        opts[L]=txt.strip()
    return stem,opts
JUNK=re.compile(r"\s*(NTOS GERAIS|OS ESPECÍFICOS --|OBJETIVAS --|HISTÓRIA E GEOGRAFIA ?DE RONDÔNIA|RACIOCÍNIO LÓGICO|NOÇÕES DE [A-ZÇÃÕÉÍÓÚ ]+|LÍNGUA PORTUGUESA)\s*$")
def reflow(t):
    ls=t.split("\n"); out=[]
    for l in ls:
        if out and not re.match(r"^(I|II|III|IV|V)\s",l) and not re.match(r"^(Assinale|Estão|Está|Julgue)\b",l): out[-1]+=" "+l
        else: out.append(l)
    return "\n".join(out)
def clean(t):
    t=JUNK.sub("",t)
    t=re.sub(r"\(cid:\d+\)","",t)
    t=re.sub(r"\s+([.,;:?!])",r"\1",t)
    t=re.sub(r"[ \t]{2,}"," ",t)
    t=re.sub(r"(\w)-\s+(\w)",lambda m:m.group(0),t)
    return t
out=[]
for pdf in ["/tmp/pcro/733_PCROAGENTE_CG1_01.pdf","/tmp/pcro/733_PCROAGENTE_001_01.pdf"]:
    qs,pre,imgmap=parse(pdf)
    qs.sort(key=lambda q:q['n'])
    # support texts
    support=None; supports={}
    # first text from pre
    prelines=[t for t in pre]
    si=[i for i,t in enumerate(prelines) if re.match(r"^Texto\s+CG1A\d-",t)]
    cur_support=None
    if si: cur_support="\n".join(prelines[si[0]:])
    for q in qs:
        lines=[x for x in q['lines'] if not (x[0]==0 and x[1]==1 and x[2]<135 and "CG1" not in x[3])]
        txts=[x[3] for x in lines]
        # support text inside lines: starts with "Texto CG"
        ti=[i for i,t in enumerate(txts) if re.match(r"^Texto\s+CG1A\d-",t)]
        new_support=None
        if ti:
            new_support="\n".join(txts[ti[0]:]); txts=txts[:ti[0]]
        q['support']=cur_support; q['txts']=txts
        if new_support: cur_support=new_support
        # images
        pages=set(); vis=False
        cols={}
        for x in lines: cols.setdefault((x[0],x[1]),[]).append(x[2])
        for key,tops in cols.items():
            a,b=min(tops)-4,max(tops)+70
            for (t0,t1) in imgmap.get(key,[]):
                if t1>=a and t0<=b: vis=True
        q['vis']=vis
        out.append(q)
res=[]
for q in out:
    n=q['n']
    q['txts']=[t for t in q['txts'] if t.strip() not in ('E PROCESSUAL PENAL','PROCESSUAL PENAL')]
    r=split_opts(q['txts'])
    raw="\n".join(q['txts'])
    vis=q['vis'] or "Internet: <" in raw or n in (57,) or "(cid:" in raw or bool(re.search(r"\b(figura|gráfico|tabelas?|cartogramas?|mapa|imagem|planilha)\b",raw,re.I))
    if r is None: res.append(dict(n=n,err=True,raw=raw)); continue
    stem,opts=r
    # drop stem lines with trailing header remains
    res.append(dict(n=n,subject=subj(n),support=clean(q['support']) if q['support'] and n<=17 or (q['support'] and n==20) else None,stem=reflow(clean(stem)),options={k:clean(v) for k,v in opts.items()},answer=GAB[n],needs_visual=vis or ("(cid:" in raw)))
json.dump(res,open("/tmp/pcro/q.json","w"),ensure_ascii=False,indent=1)
print(len(res),sum(1 for r in res if r.get('err')),sum(1 for r in res if r.get('needs_visual')))
print([r['n'] for r in res if r.get('err')])
print([r['n'] for r in res if r.get('needs_visual')])
