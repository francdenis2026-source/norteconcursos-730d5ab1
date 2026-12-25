/**
 * Vídeos curtos do TikTok, por aula. Só entra vídeo com a fala conferida e aprovado pelo dono da plataforma.
 * O vídeo toca no player oficial do TikTok e o crédito do autor fica sempre à vista.
 */
export type QuickTip = { id: string; user: string; author: string; title: string; seconds: number; /** Ajuste que o aluno precisa ler junto. */ note?: string };

export const DICAS_RAPIDAS: Record<string, QuickTip[]> = {
  arq_conc: [
    { id: "7710615290467355925", user: "concursonamiracp", author: "Concurso na Mira", title: "Princípio da proveniência em uma questão comentada", seconds: 72 },
  ],
  arq_ciclo: [
    { id: "7250942799443463429", user: "focusconcursos", author: "Focus Concursos", title: "O que é a teoria das três idades", seconds: 61 },
    { id: "7491669114793004343", user: "projcaveira", author: "Projeto Caveira", title: "Valor primário e secundário: a pegadinha do arquivo intermediário", seconds: 64 },
    { id: "7707452954055298325", user: "concursonamiracp", author: "Concurso na Mira", title: "Questões comentadas para a PC-AC: idades, transferência e recolhimento", seconds: 1007 },
  ],
  arq_dig: [
    { id: "7429414183206227205", user: "agarotadoarquivo", author: "A Garota do Arquivo", title: "Documento digital e documento digitalizado: qual a diferença", seconds: 53,
      note: "O vídeo chama de “digital” o documento que já nasce em sistema. Na prova, o nome dele é nato-digital. O digitalizado também é um documento digital, só que feito a partir do papel." },
  ],
  arq_info: [
    { id: "7530363777133415686", user: "vitor.memoria", author: "Vitor Memória", title: "Macete dos prazos de sigilo: 25, 15 e 5 anos", seconds: 55 },
    { id: "7179552726290795781", user: "eronprofessor", author: "Eron Professor", title: "Lei 8.159, art. 18: pegadinhas sobre o Arquivo Nacional", seconds: 184 },
  ],
  cont_pericia: [
    { id: "7449124600585161990", user: "tata_soquecontadora", author: "Thais Campos", title: "O que é perícia contábil e quem pode fazer", seconds: 83 },
  ],
  cont_mf: [
    { id: "7277635094708325637", user: "profdombrauskas", author: "Rafael Dombrauskas", title: "Juros compostos: montante e juros em uma questão", seconds: 128 },
  ],
  cont_dem: [
    { id: "7622062760943209746", user: "michellidutra", author: "Michelli Dutra", title: "Balanço patrimonial é a foto, DRE é o filme", seconds: 75 },
  ],
  cont_conc: [
    { id: "7594214467672624405", user: "prof_brunogiancarlo", author: "Prof. Bruno Giancarlo", title: "Ativo, passivo e patrimônio líquido no balanço", seconds: 168 },
  ],
  cont_escrit: [
    { id: "7708885352408304914", user: "valdenorcarneiro2022", author: "Valdenor Carneiro", title: "Partidas dobradas: para cada débito, um crédito", seconds: 60,
      note: "O livro de Luca Pacioli que divulgou as partidas dobradas é de 1494." },
  ],
  cont_contas: [
    { id: "7609036698596560149", user: "ruthcontadora", author: "Ruth Contadora", title: "Natureza das contas: devedora ou credora", seconds: 109 },
  ],
  cont_mov: [
    { id: "7467142536251968773", user: "profrenanduarte", author: "Renan Duarte", title: "As três fases da lavagem de dinheiro", seconds: 75 },
  ],
  cont_banco: [
    { id: "7686570995192286471", user: "gbconcurseiro", author: "GB Concurseiro", title: "CMN ou Banco Central: quem faz o quê", seconds: 112 },
  ],
  tendencia: [
    { id: "7356753648417836293", user: "sandrocuriodicasdemat", author: "Sandro Curió", title: "Média, moda e mediana em 32 segundos", seconds: 32 },
  ],
  dispersao: [
    { id: "7031539933026192646", user: "profpedrofranca", author: "Pedro França", title: "Variância e desvio padrão, passo a passo", seconds: 58,
      note: "A conta do vídeo divide pelo total de valores (variância da população). Se a questão falar em amostra, divida por n − 1." },
  ],
  ti_cripto: [
    { id: "7716998762232565010", user: "rhadyja.ti", author: "Rhadyja", title: "Hash serve para verificar a integridade", seconds: 80 },
    { id: "7342904891997736198", user: "marcel.rios", author: "Prof. Marcel Rios", title: "Criptografia de chave simétrica e assimétrica", seconds: 90 },
  ],
  ti_leis: [
    { id: "7678676875601841428", user: "concursedireito", author: "Concurse Direito", title: "Invasão de dispositivo informático (CP, art. 154-A)", seconds: 78 },
  ],
  ti_ia: [
    { id: "7711378725475994898", user: "rhadyja.ti", author: "Rhadyja", title: "Alucinação: quando a IA inventa a resposta", seconds: 53 },
  ],
  ti_seg: [
    { id: "7283866977586695430", user: "rodriveon", author: "@rodriveon", title: "O que o backup incremental copia", seconds: 72 },
  ],
  ti_redes: [
    { id: "7705569713400728839", user: "radartechtok", author: "RadarTechTok", title: "As sete camadas do modelo OSI", seconds: 150 },
  ],
  ti_bd: [
    { id: "7649718708964740373", user: "manda_resumos", author: "@manda_resumos", title: "Chave primária e chave estrangeira em uma questão", seconds: 178 },
  ],
  ti_plan: [
    { id: "7644586511010172180", user: "canal.das.planilhas", author: "Dicas de Excel e Planilhas", title: "PROCV na prática", seconds: 70 },
  ],
  ti_org: [
    { id: "7509876300828445957", user: "prof.alansouza", author: "@prof.alansouza", title: "Extensões de arquivo do Word, Excel e PowerPoint", seconds: 135 },
  ],
  ti_conc: [
    { id: "7713988126947069192", user: "cardsnexo", author: "CardsNexo", title: "Memória RAM é volátil: macete da mesa e do armário", seconds: 62 },
  ],
  ti_so: [
    { id: "7568920792440917255", user: "prof.alansouza", author: "@prof.alansouza", title: "Comandos do Linux: ls, mkdir, rm e cd", seconds: 145 },
  ],
  ana_met: [
    { id: "7699149596701887764", user: "professorteofanes", author: "Professor Teofanes", title: "Cinco dicas sobre a atividade de inteligência", seconds: 79 },
  ],
  ana_com: [
    { id: "7709232730403294471", user: "inteligenciapolicial", author: "Inteligência Policial Concursos", title: "Interceptação telefônica: quem pede, quem decide e o prazo", seconds: 40,
      note: "O vídeo diz que o juiz não age por iniciativa própria na investigação (CPP, art. 3º-A). O STF admite que ele determine, em casos pontuais, diligências suplementares para tirar dúvida sobre ponto relevante (ADI 6.298)." },
  ],
  ana_org: [
    { id: "7670664823218244882", user: "fernanda.santos4935", author: "Fernanda Santos", title: "Dados não estruturados em uma questão", seconds: 39 },
  ],
  ana_prot: [
    { id: "7185296127107910918", user: "leisdeconcursos", author: "Mariana Santos", title: "Dado pessoal e dado sensível na LGPD", seconds: 89 },
  ],
  ana_conc: [
    { id: "7197068392572996869", user: "detudoumpouc0_", author: "De Tudo um Pouco", title: "Dado, informação e conhecimento: qual a diferença", seconds: 156 },
  ],
  adm_funcoes: [
    { id: "7661476395809377556", user: "luisbergamoceo", author: "Luis Bérgamo", title: "PODC: planejar, organizar, dirigir e controlar", seconds: 114 },
  ],
  adm_org: [
    { id: "7329882683868237061", user: "carranzacursos", author: "Carranza Cursos", title: "Tipos de departamentalização", seconds: 45 },
  ],
  adm_qual: [
    { id: "7534020522485566726", user: "segurancanotrabalhotst", author: "Mundo SST Online", title: "Ciclo PDCA: as quatro etapas", seconds: 68 },
  ],
  port_conc: [
    { id: "7335210608926674182", user: "prof.marciolazaro", author: "Prof. Márcio Lázaro", title: "Concordância com “que” e com “quem”", seconds: 103 },
  ],
  port_reg: [
    { id: "7351503519654087942", user: "leticiaprof", author: "Letícia Prof", title: "Crase: o macete de trocar por palavra masculina", seconds: 155 },
  ],
  port_pont: [
    { id: "7262365119261428997", user: "prof.marciolazaro", author: "Prof. Márcio Lázaro", title: "Vírgula antes do “e”: quando usar", seconds: 189 },
  ],
  port_interp: [
    { id: "7566557048050044178", user: "goat.estuda", author: "Goat Estuda", title: "Tipos de texto: como identificar cada um", seconds: 158 },
  ],
  port_sem: [
    { id: "7299613220178889990", user: "prof.marciolazaro", author: "Prof. Márcio Lázaro", title: "Acentuação: questão da FGV comentada", seconds: 149 },
  ],
  port_red: [
    { id: "7434199702712651063", user: "heloisav05", author: "HelenaSC", title: "Para que serve a mensagem na redação oficial", seconds: 91 },
  ],
  port_sint: [
    { id: "7628319755992108296", user: "ilimitei", author: "Ilimitei", title: "Complemento nominal ou adjunto adnominal", seconds: 62 },
  ],
  port_coesao: [
    { id: "7575681452289903888", user: "professoralarissaataide", author: "Professora Larissa Ataíde", title: "“Porque” com ideia de causa", seconds: 58 },
  ],
  port_coloc: [
    { id: "7665404552241286418", user: "playnoportugues", author: "Profa. Rafaela Santos", title: "Próclise, ênclise e mesóclise", seconds: 101 },
  ],
  port_figuras: [
    { id: "7643937131588766994", user: "prof.marciolazaro", author: "Prof. Márcio Lázaro", title: "Metonímia: o instrumento no lugar da pessoa", seconds: 59 },
  ],
  port_tempos: [
    { id: "7295459738643467526", user: "prof.marciolazaro", author: "Prof. Márcio Lázaro", title: "Indicativo, subjuntivo e imperativo", seconds: 127 },
  ],
  rl_prop: [
    { id: "7678830605857033490", user: "codigodafarda", author: "Código da Farda", title: "Tabela-verdade dos conectivos com macetes", seconds: 152 },
  ],
  rl_cond: [
    { id: "7332105130915024133", user: "profeveon", author: "ProfeVeon", title: "Negação do “se… então”: a regra do MANÉ", seconds: 89 },
  ],
  rl_conj: [
    { id: "7605682363556711700", user: "prof.filipetai", author: "@prof.filipetai", title: "Conjuntos: quantos gostam de apenas um esporte", seconds: 140 },
  ],
  comb: [
    { id: "7255091244156652805", user: "sandrocuriodicasdemat", author: "Sandro Curió", title: "Permutação, arranjo e combinação: como diferenciar", seconds: 51 },
    { id: "7331112920622959878", user: "profdombrauskas", author: "Rafael Dombrauskas", title: "Números de três algarismos distintos: princípio da contagem", seconds: 143 },
    { id: "7470260519287409975", user: "proffrancivaldo", author: "Prof. Francivaldo Silva", title: "Arranjo ou combinação? Escolher 3 de 5 frutas", seconds: 111 },
  ],
  rl_comb: [
    { id: "7628277446810422535", user: "sandrocuriodicasdemat", author: "Sandro Curió", title: "Permutação ou arranjo: como diferenciar", seconds: 60 },
  ],
  rl_seq: [
    { id: "7591186334514040084", user: "gabimatica_", author: "@gabimatica_", title: "Calendário: que dia da semana será daqui a 638 dias", seconds: 86 },
  ],
  rl_pct: [
    { id: "7589251234834484501", user: "proffrancivaldo", author: "Prof. Francivaldo Silva", title: "Como achar o preço antes do desconto", seconds: 164 },
  ],
  info_win: [
    { id: "7679934243509636373", user: "marcel.rios", author: "Prof. Marcel Rios", title: "Atalhos do Windows cobrados em prova", seconds: 77 },
  ],
  info_word: [
    { id: "7684030925746736405", user: "marcel.rios", author: "Prof. Marcel Rios", title: "Atalhos do Word cobrados em prova", seconds: 73 },
  ],
  info_excel: [
    { id: "7530293323102211384", user: "prof.alansouza", author: "@prof.alansouza", title: "MED não é MÉDIA: como calcular a mediana", seconds: 153 },
  ],
  info_net: [
    { id: "7617245330395991317", user: "marcel.rios", author: "Prof. Marcel Rios", title: "Cookies de sessão, permanentes e de terceiros", seconds: 69 },
  ],
  info_seg: [
    { id: "7297589825220201734", user: "rodriveon", author: "@rodriveon", title: "Worm: o programa malicioso que se espalha sozinho", seconds: 89 },
  ],
  acre_hist: [
    { id: "7706165960981368084", user: "professorbigodao", author: "Professor Bigodão", title: "Como o Acre virou Brasil", seconds: 73 },
  ],
  acre_geo: [
    { id: "7706612616054983944", user: "concursonamiracp", author: "Concurso na Mira", title: "Mesorregiões e microrregiões do Acre", seconds: 129,
      note: "Esta é a divisão tradicional do IBGE. Desde 2017, o instituto usa regiões intermediárias (Rio Branco e Cruzeiro do Sul) e cinco regiões imediatas. Veja qual divisão a questão pede." },
  ],
  acre_soc: [
    { id: "7647200663667199240", user: "arquivo.da.historia", author: "Arquivo da História", title: "Chico Mendes, os empates e as reservas extrativistas", seconds: 83 },
  ],
  acre_eco: [
    { id: "7270894255772634373", user: "prof_.luis", author: "Prof. Luís", title: "Como funcionava o sistema de aviamento", seconds: 57 },
  ],
  const_dir: [
    { id: "7706567510807760148", user: "legislaoparaconcu", author: "@legislaoparaconcu", title: "Quando a polícia pode entrar na casa", seconds: 68,
      note: "O vídeo chama de súmula, mas é uma tese de repercussão geral do STF: Tema 280 (RE 603.616)." },
  ],
  const_adm: [
    { id: "7585620945696541973", user: "profdiegocerqueira", author: "Diego Cerqueira", title: "Acumulação de cargo de professor depois da EC 138/2025", seconds: 107 },
  ],
  const_pf: [
    { id: "7706479329479298324", user: "legislaoparaconcu", author: "@legislaoparaconcu", title: "Fundamentos (art. 1º) e objetivos (art. 3º)", seconds: 40 },
  ],
  const_os: [
    { id: "7395239621128359173", user: "mylinkcursos", author: "My Link Cursos", title: "O que compõe a seguridade social (art. 194)", seconds: 78 },
  ],
  dadm_pod: [
    { id: "7715751376726379783", user: "dicas.para.concursos", author: "Dicas para concursos policiais", title: "Os poderes administrativos em resumo", seconds: 84 },
  ],
  dadm_atos: [
    { id: "7715593739405708552", user: "dicas.para.concursos", author: "Dicas para concursos policiais", title: "Elementos e atributos do ato administrativo", seconds: 107 },
  ],
  dadm_imp: [
    { id: "7544877473218039096", user: "nathycbueno", author: "Nathy Bueno", title: "Quem pode responder por improbidade", seconds: 51 },
  ],
  dadm_resp: [
    { id: "7625036860552711445", user: "carolina.vahia", author: "Carolina Vahia", title: "Responsabilidade objetiva e subjetiva", seconds: 39 },
  ],
  dadm_princ: [
    { id: "7704450727594315015", user: "thaynaconcursos", author: "Thayna Concursos", title: "LIMPE: os princípios do art. 37", seconds: 55 },
  ],
  dadm_org: [
    { id: "7334844425404812549", user: "gabaritandonoconcurso", author: "Gabaritando no Concurso", title: "Desconcentração e descentralização", seconds: 112 },
  ],
  dadm_ag: [
    { id: "7716561018993806644", user: "gbconcurseiro", author: "GB Concurseiro", title: "Cargo, emprego e função pública", seconds: 90 },
  ],
  penal_crime: [
    { id: "7675187120906013972", user: "yvescorreia", author: "Yves Correia", title: "Tentativa, desistência voluntária e arrependimento eficaz", seconds: 107 },
  ],
  penal_esp: [
    { id: "7265067348892142854", user: "professorrodrigotiago", author: "Rodrigo Tiago", title: "Homicídio privilegiado e qualificado ao mesmo tempo", seconds: 85 },
  ],
  penal_func: [
    { id: "7710679943348309266", user: "franciscodorumo", author: "Francisco Junior", title: "Peculato, concussão e corrupção passiva: olhe o verbo", seconds: 60 },
  ],
  penal_leis: [
    { id: "7643147756336418066", user: "o_marcosbrito", author: "@o_marcosbrito", title: "Lei de Tortura em resumo", seconds: 192 },
  ],
  penal_ip: [
    { id: "7686657204987890962", user: "deypsonfh", author: "@deypsonfh", title: "Inquérito policial em 60 segundos", seconds: 64,
      note: "Com a Lei 13.964/2019, quem decide pelo arquivamento é o próprio Ministério Público (CPP, art. 28). O delegado nunca arquiva o inquérito (CPP, art. 17)." },
  ],
  penal_prova: [
    { id: "7321180708964273414", user: "minutosdepenall", author: "Lorrane Paraviso", title: "Cadeia de custódia: as dez etapas", seconds: 90 },
  ],
  penal_pris: [
    { id: "7713345700255255826", user: "dicas.para.concursos", author: "Dicas para concursos policiais", title: "Prisão temporária e prisão preventiva", seconds: 91 },
  ],
  leginst_lon: [
    { id: "7307398783548132613", user: "zampierbruno", author: "Zampier", title: "Permuta e cessão entre polícias civis (art. 25)", seconds: 78,
      note: "O veto citado no vídeo foi mantido pelo Congresso em 2024. A lei permite permuta e cessão, mas não a transferência definitiva depois de dois anos." },
  ],
  frequencias: [
    { id: "7600888552880213264", user: "nem.mesmo.errado", author: "Nem Mesmo Errado!", title: "Tabela de frequências: absoluta, acumulada e relativa", seconds: 94 },
  ],
  probabilidade: [
    { id: "7271200091564723462", user: "luisfelipemrad", author: "Luis Felipe", title: "Probabilidade condicional com uma tabelinha", seconds: 78 },
    { id: "7368999683278048517", user: "profdombrauskas", author: "Rafael Dombrauskas", title: "União de dois eventos: como achar P(B)", seconds: 117 },
  ],
  valor_esperado: [
    { id: "7710287752935443732", user: "pedroromanholii", author: "Pedro Romanholi", title: "Valor esperado na soma de dois dados", seconds: 91,
      note: "Valor esperado é a média dos resultados, cada um com o peso da sua probabilidade. Ele não é, por definição, o resultado mais provável: nos dois dados os dois coincidem em 7." },
  ],
  const_seg: [
    { id: "7703967079879249170", user: "denisesousa950", author: "Papo de Prova", title: "Art. 144: o que cabe a cada polícia", seconds: 503,
      note: "“Força investigativa suprema” não está na Constituição. O que cai: a Polícia Federal exerce, com exclusividade, a polícia judiciária da União (art. 144, § 1º, IV). O vídeo é anterior à EC 142/2026, que não cai nesta prova." },
  ],
  const_dp: [
    { id: "7603551694764412167", user: "mapas.de.direitoo", author: "Emilly Laurentino", title: "Direitos políticos: perda, suspensão e a cassação proibida", seconds: 54,
      note: "O vídeo trata só da perda por cancelamento da naturalização. Sobre a recusa de obrigação a todos imposta (art. 15, IV), há divergência entre perda e suspensão." },
  ],
  arq_gest: [
    { id: "7563826955850681612", user: "prof.leandroguimaraes", author: "Professor Leandro Guimarães", title: "Protocolo: qual é a função principal", seconds: 51 },
  ],
  arq_pres: [
    { id: "7629096473753423120", user: "assembleiasp", author: "Alesp", title: "Restauração de uma partitura: do banho à reencolagem", seconds: 91 },
  ],
  ti_meta: [
    { id: "7691802157179243794", user: "dutra_sec", author: "Gabriel Dutra", title: "Metadados: a localização escondida em uma foto", seconds: 69,
      note: "Metadados podem ser alterados ou apagados. Sozinhos, são indício, não prova do local ou da autoria." },
  ],
  adm_plan: [
    { id: "7342950789549182213", user: "cortaquepassa", author: "Corta que Passa", title: "Planejamento estratégico, tático e operacional", seconds: 110 },
  ],
  adm_dir: [
    { id: "7720410686790094100", user: "enfcesarwillian", author: "Enfcesarwillian", title: "Estilos de liderança em uma questão da FGV", seconds: 109 },
  ],
  ana_tempo: [
    { id: "7709636448672140565", user: "atlas.da.prova", author: "Atlas da prova", title: "Meio-dia em Brasília: que horas são no Acre?", seconds: 26 },
  ],
  ana_cruz: [
    { id: "7443124390218173752", user: "fantasticinfo", author: "Fantastic Info", title: "Excel: quem está em uma lista e falta na outra", seconds: 53 },
  ],
  ana_geo: [
    { id: "7556368167002590475", user: "porquepi09", author: "Porque Pi", title: "Escala: da medida no mapa à distância real", seconds: 80 },
  ],
  conceitos: [
    { id: "7550102275642051896", user: "deborah.monografia", author: "Monografia do Triunfo", title: "Tipos de variáveis: nominal, ordinal, discreta e contínua", seconds: 429 },
  ],
  posicao: [
    { id: "7715222618193825044", user: "cienciaemmotion", author: "Ciência em motion", title: "Quartis, decis, percentis e boxplot em um exemplo", seconds: 162 },
  ],
  binomial: [
    { id: "7487968443996572983", user: "alci_junior_mat", author: "Professor Alcí Júnior", title: "Binomial: quatro vitórias em seis jogos", seconds: 179 },
  ],
  adm_ctrl: [
    { id: "7629070002305387797", user: "alangestao", author: "Prof Alan Gestão", title: "Planejar, organizar, dirigir e controlar: como o controle fecha o ciclo", seconds: 535,
      note: "O vídeo não separa os tipos de controle. Lembre: prévio é antes, concomitante é durante e posterior é depois da execução." },
  ],
};

export const tipUrl = (tip: QuickTip) => `https://www.tiktok.com/@${tip.user}/video/${tip.id}`;
export const tipLength = (seconds: number) => {
  const minutes = Math.floor(seconds / 60), rest = seconds % 60;
  return minutes ? `${minutes} min${rest ? ` ${rest} s` : ""}` : `${rest} s`;
};
