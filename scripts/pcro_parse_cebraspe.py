import pdfplumber, re, json, sys
HDR=re.compile(r"CEBRASPE\s*–\s*PC/RO|^\s*733\w*N\d{5,}\s*$|^Espaço livre$|^-- (PROVAS OBJETIVAS|CONHECIMENTOS).*|^\s*\d+\s*$")
SUBJ=["LÍNGUA PORTUGUESA","RACIOCÍNIO LÓGICO","HISTÓRIA E GEOGRAFIA DE RONDÔNIA","NOÇÕES DE ESTATÍSTICA","NOÇÕES DE INFORMÁTICA","NOÇÕES DE ADMINISTRAÇÃO","NOÇÕES DE CONTABILIDADE","NOÇÕES DE DIREITO PENAL","NOÇÕES DE DIREITO CONSTITUCIONAL","NOÇÕES DE DIREITO ADMINISTRATIVO","NOÇÕES DE MEDICINA LEGAL"]
def lines_of(pdfpath):
    out=[]  # (page,col,top,text,imgs_overlap)
    with pdfplumber.open(pdfpath) as pdf:
        for pi,p in enumerate(pdf.pages):
            W=p.width
            for ci,(x0,x1) in enumerate([(0,W/2),(W/2,W)]):
                c=p.crop((x0,0,x1,p.height))
                words=c.extract_words(keep_blank_chars=False,use_text_flow=False,extra_attrs=["size"])
                rows={}
                for w in words:
                    k=round(w['bottom']/3)
                    rows.setdefault(k,[]).append(w)
                imgs=[(i['top'],i['bottom']) for i in c.images if not ((60<=i['x1']-i['x0']<=75 and 20<=i['bottom']-i['top']<=28) or (i['x1']-i['x0']<=22))]
                for k in sorted(rows):
                    ws=sorted(rows[k],key=lambda w:w['x0'])
                    t=" ".join(w['text'] for w in ws)
                    out.append(dict(page=pi,col=ci,top=ws[0]['top'],text=t))
                out.append(dict(page=pi,col=ci,top=1e9,text="",imgs=imgs))
    return out
def parse(pdfpath):
    L=lines_of(pdfpath)
    qs=[];cur=None;subject=None;support=[];pre=[]
    imgmap={}
    for l in L:
        if "imgs" in l: imgmap[(l['page'],l['col'])]=l['imgs']; continue
        t=l['text'].strip()
        if not t or HDR.search(t) and not t.startswith("Questão"): 
            if t in SUBJ: pass
            else: continue
        m=re.match(r"^Questão\s+(\d+)\s*$",t)
        if t in SUBJ or any(t==s for s in SUBJ):
            subject=t; continue
        if m:
            cur=dict(n=int(m.group(1)),subject=subject,lines=[],page=l['page'],col=l['col'],top=l['top'],support=None,start=(l['page'],l['col'],l['top']))
            qs.append(cur); continue
        if re.match(r"^Texto\s+\w+",t) and cur is not None and False: pass
        if cur is None: pre.append(t)
        else: cur['lines'].append((l['page'],l['col'],l['top'],t))
    return qs,pre,imgmap
if __name__=="__main__":
    qs,pre,im=parse(sys.argv[1])
    print(len(qs),[q['n'] for q in qs][:5],qs[0]['subject'])
    for q in qs[:2]+qs[30:31]:
        print(q['n'],q['subject']); print("\n".join(x[3] for x in q['lines'])); print('---')
