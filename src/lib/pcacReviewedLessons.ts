import type { Question } from "./questionFormat";
import { pcacSyllabusSubjects } from "./investigatorCatalog";

// Revisão individual de autorais PC-AC: ID completo, disciplina e rótulo conferido.
// O mesmo rótulo de origem pode reunir perguntas de aulas diferentes.
const groups: [string, string, string, string[]][] = [
  ["const", "const_adm", "Administração Pública e servidores (arts. 37 a 41)", ["e586d483-cbac-49f0-8001-07feed2602ee"]],
  ["const", "const_ac", "Segurança pública e Polícia Civil na Constituição estadual", ["83d34d03-572f-46e6-8df8-c3f348a97b02","2f6830ab-1d68-46f2-8441-cb122f4a82f3"]],
  ["analise", "ana_conc", "Dado, informação, conhecimento e inteligência", ["22175986-d539-46d2-b5c3-00c9f8515968"]],
  ["analise", "ana_org", "Qualidade e problemas comuns", ["c2f23df3-983a-454b-9c8f-c7f9146406ef"]],
  ["analise", "ana_cruz", "Falso positivo, homônimos e divergências", ["2bc892e9-7d1a-4135-9121-a271d1140007"]],
  ["analise", "ana_cruz", "Chaves e passo a passo do cruzamento", ["bd880d90-639a-44f3-9357-e5daa53b9b78"]],
  ["arquivologia", "arq_info", "Dados e informações pessoais", ["f108e98e-3ab5-4316-97cd-6d4911639f1f", "f95164cc-61be-43ea-82f5-2c791e16eaf9", "0a71bfd2-aca3-49f0-8ece-4722b6a21e52"]],
  ["arquivologia", "arq_pres", "Preservação, conservação e restauração", ["bef3c8cd-ea22-40c0-b02a-752e9bdca84d"]],
  ["arquivologia", "arq_pres", "Acondicionamento e rotinas de cuidado", ["cf9bf8fe-3b7e-4dbd-b65e-353dc130d669"]],
  ["arquivologia", "arq_dig", "Autenticidade, integridade e versões", ["38ced1c6-9fec-41a6-ac3d-a1a64af6ea23", "499f9581-07fe-4245-a5ba-a551e08f5f6f"]],
  ["arquivologia", "arq_gest", "Tabela de temporalidade", ["0993a461-42fb-4c64-8f89-d150aea2cadb"]],
  ["arquivologia", "arq_ciclo", "Valor primário e secundário", ["d0dbf163-14b6-4ce5-8f68-bf7c4edd9424"]],
  ["arquivologia", "arq_ciclo", "Transferência, recolhimento e eliminação", ["3f354741-69f6-4d79-a2ca-58011158abe2", "6bbd08f1-7145-4276-a106-a99141e5ac8e"]],
  ["arquivologia", "arq_ciclo", "Três idades: corrente, intermediária e permanente", ["f4a25687-84bf-4639-bd97-c8269d85812e"]],
  ["arquivologia", "arq_gest", "Classificação e plano de classificação", ["7a0200a0-d3f0-4685-90be-d7fa4a759508", "f1a61bb3-b623-4b53-b23f-e8c21ec108e5"]],
  ["arquivologia", "arq_gest", "Protocolo e tramitação", ["7e63d88a-4afa-49db-a256-68bef8e60090"]],
  ["arquivologia", "arq_dig", "SIGAD e e-ARQ Brasil", ["64ac7010-1748-4e96-8909-f1a2b8258eb3", "d8d0da23-a754-40bf-8c0a-162007f60b00"]],
  ["arquivologia", "arq_info", "Graus de sigilo e prazos", ["8a69c22a-026f-4055-bd84-a301e1785794"]],
  ["arquivologia", "arq_dig", "Metadados e indexação", ["bd5bbd7a-e862-49ac-adc2-6211a3a2a05c", "be6e577b-0193-41ae-91fd-306f8f67bc92"]],
  ["arquivologia", "arq_gest", "Métodos de arquivamento", ["38ff6570-71fe-4f0f-9f66-55d0adde3302"]],
  ["arquivologia", "arq_gest", "Avaliação e destinação", ["c7903685-cb5f-4dc1-a214-1ad67ba7d5dd"]],
  ["arquivologia", "arq_conc", "Princípios e características do documento", ["01cdd3d2-8b6d-4825-bdf3-c7e11d8b83fb", "8d316014-2e6f-41fd-86ae-73e2a3fdd4b9"]],
  ["contabilidade", "cont_mov", "Organização dos dados e método de análise", ["12d16c0e-0169-430b-9764-c4e2edfe41d9"]],
  ["contabilidade", "cont_mov", "Transferências recorrentes e fracionadas", ["974b2824-2213-48fa-a47f-5bd70978ab20"]],
  ["contabilidade", "cont_dem", "DFC, DVA e outras demonstrações", ["51bbf83a-8a15-4b3b-8cfd-e644d455c33a", "68fc7881-90c1-4845-85e7-0e1725fa7c3e"]],
  ["contabilidade", "cont_mf", "Valor presente", ["4658f36e-e923-4611-8fd5-aff285e3e9d2"]],
  ["contabilidade", "cont_contas", "Estoques, imobilizado e intangível", ["aa7dd53c-b24a-4da5-887c-2f6c94d65cc0"]],
  ["contabilidade", "+Normas contábeis avançadas", "Valor recuperável (impairment)", ["3fa27cf9-13ab-4d28-849a-9339379d975b", "5b554570-1404-4d00-a87e-861338a89dc4"]],
  ["contabilidade", "+Normas contábeis avançadas", "Investimentos e consolidação", ["2b57b888-af11-4750-bc66-db2f8bd8ef75", "eb5741a6-c43e-436d-a06d-fa8496b0c9c6"]],
  ["contabilidade", "cont_conc", "Capital social, reservas e dividendos", ["6c074a6f-17c9-472b-83d3-75316f628269", "d60f20c5-9fba-4eef-9d52-8fb2f5dada2f"]],
  ["estatistica", "probabilidade", "Eventos independentes e exclusivos", ["0454929b-58ea-4ed0-8efa-c6d90b4b374b", "0c1fb075-c060-41a3-83f8-578358cf3795", "40e9534c-3171-40f9-a537-6cb1c67002ee", "4fb15cd6-9ec1-489d-bd7c-49eb882ee3f1", "60bc61ca-37c2-47b8-a4d0-6c964952850a", "a2c1742d-818f-4486-903b-6a7fabba097c", "a76074b6-4db8-4f13-9a88-f340584463eb", "ac03754f-9f28-417e-809f-7aacb1904895", "b13905f7-803c-4b26-bd53-c228beb972ea", "d25e0fd0-c21b-40b5-b72d-b223d240d8f3", "da5433fa-7250-41af-b593-0073b970bef3", "f620d4a9-def3-46e8-8216-09781624def2", "fd929e18-e74a-4e2e-b5fa-1695cb9d4452", "fe93935d-3e23-4583-8c59-4043993d9723", "1751f0f1-69e6-47ce-a60f-8d19c063c092", "8f020272-4fdc-49ca-8fad-12d55afd03a0"]],
  ["estatistica", "probabilidade", "União, interseção e complementar", ["0a411699-90b8-46e4-8e3e-c92c2a52af39", "1f82f8f2-75f3-41a1-8974-6a58f7a7cce4", "2416eb79-adc9-4b60-8497-deaf2f9fb0c9", "93479615-d4d2-47fd-be08-1cb725c41b8d", "9b24a6da-8fb5-43ec-b834-ae9c5112c1cc", "9f472af9-4031-43c5-bfef-8494ec7df2ad", "e5ae06a0-4d22-4842-9ab5-c45ce779b4fb", "ee7fe820-02d9-42ef-b5c3-2a44a3d0a857", "d86eab7a-80b9-4299-b0b9-7a04e605b926"]],
  ["estatistica", "probabilidade", "Espaço amostral e cálculo básico", ["26292034-f9fc-4dfe-bec7-6768448807cd"]],
  ["estatistica", "probabilidade", "Retiradas sem reposição", ["766cedd6-9995-4f7f-8208-8a72d900be72"]],
  ["estatistica", "probabilidade", "Probabilidade condicional, total e Bayes", ["928c0d4e-bb7d-4c1b-ae00-5202bcb01592", "bb7c683b-611a-44b9-a78c-0fc851d4b3fe", "c3dd5f8a-19ea-40ae-9b53-45ecbe7052bc", "d9eeab6c-04dc-4eef-8314-af5cd4bab0af", "e7e99368-6ddc-48be-9ae6-d5c5fd456e11", "274bd6ca-d9b5-4caf-8c1d-fe4ed5364cb8"]],
  ["leginst", "leginst_lc", "Prescrição e afastamento preventivo", ["b95546b1-488f-4265-aafb-f7131129958a", "fcfe9ae3-73d9-4364-8235-8ae5fb263d0e"]],
  ["leginst", "leginst_lc", "Direitos, deveres e recompensas", ["3fd14280-58fb-4e93-af7f-3e36f96502cb", "fae82f72-309f-4b12-87e3-15609888b9bc"]],
  ["leginst", "leginst_lc", "Ingresso, formação, estágio e lotação", ["7b01168e-5bf8-4cd1-9c1a-b9b313fddc71"]],
  ["leginst", "leginst_lc", "Organização, cargos e competência", ["a2ead9f2-ad93-41d5-97a0-329dbac99bd2", "38ef61a0-7230-45c4-86c4-87bc00177924"]],
  ["leginst", "leginst_est", "Provimento, posse, estágio e vacância", ["c27d5bb3-92fb-4e48-b714-9aa1723ba141", "d8d10144-34f3-4844-a2b1-a3edfc82bfe7"]],
  ["leginst", "leginst_est", "Penalidades, sindicância e PAD", ["6c8f8156-2fb4-4969-98e0-29f42d92534b"]],
  ["leginst", "leginst_est", "Deveres, proibições e acumulação", ["c62f0a1d-5b4a-42fe-ad9c-72c9d7bca186", "bebd87c3-14bf-4849-8c19-280d3408cb80"]],
  ["leginst", "leginst_est", "Férias, licenças e afastamentos", ["f2546294-d4ef-4fbb-88c2-f06158e4e1e7", "ff7f32e5-74a3-4e8d-861f-e295bdd7cff7"]],
  ["leginst", "+Constituição, SUSP e Lei 12.830", "Investigação pelo delegado (Lei 12.830/2013)", ["b639b1d9-50c6-45bc-bf19-9e497133c958", "bee610da-291e-43e5-8568-960c5ed15d10"]],
  ["leginst", "leginst_lon", "Leis locais, vetos e disposições finais", ["d37e1b10-bb9e-4e35-aa3c-961570d47d9b"]],
  ["leginst", "leginst_lon", "Natureza, princípios e diretrizes", ["d83948db-284b-4752-a2fe-788852e2fb68"]],
  ["leginst", "leginst_lon", "Cargos, ingresso e atribuições", ["44340b04-481c-48fb-8b50-431d2a232d7d", "7e6cce09-6e31-4001-8be2-5ec6b84d8b23"]],
  ["leginst", "leginst_pccr", "Progressão e promoção", ["8ecb8397-b83a-4b5c-8daf-4053ae9d462c", "0a45aabf-7712-48cc-bf93-d1d7dc91c083", "3b741aea-718e-4467-ad58-735da00ce715"]],
  ["leginst", "leginst_pccr", "Carreira, classes e leis aplicáveis", ["97bfa1f0-7cbc-430c-b4f8-f663b16c219d"]],
  ["port", "port_coesao", "Coesão textual", ["d8bbee61-a875-4f6d-9dc1-b0ca13956893", "ed94e0ab-b228-49c3-bc90-2e1abd85e3eb", "4bbd401d-2238-49f0-893d-07d09d51b1c7", "e914efe1-0c9b-41d7-898d-c5d5cebbdbfe"]],
  ["port", "port_sem", "Semântica, ortografia e acentuação", ["324c78f5-d1fe-4641-84bf-e93550d1ca2d", "ec02ec7d-914c-4b12-b9e3-c6864a0f8458", "69a72518-db87-4d5a-b9ef-e1f0c88aca42", "9d18c619-d78a-4ea9-b3b4-3939fa0c029b", "686c6f52-3d26-476c-bd75-51697f3a1120", "90ad3271-0200-4e40-8e24-bedf9a3864ac", "e7d69b84-d941-47bd-a0fb-dfc41f1432d0"]],
  ["port", "port_coloc", "Colocação pronominal", ["6176e258-74c4-464b-a42e-a523ea459836", "bc071bc2-9e78-4cdb-864e-e36a72fdedb3"]],
  ["port", "port_conc", "Concordância verbal e nominal", ["0ba759b3-51a9-42e0-9087-b64558c1ead4", "4d387a61-ddf7-4aac-9b13-903fbc1d952c"]],
  ["port", "port_reg", "Regência e crase", ["59d52f3e-762b-4e30-b0a3-fb4089a3d086", "b7c0f170-c8bd-471b-99c7-8bc2950ea636", "45aa250c-2151-4a08-9511-e4fb6f132241", "6be23459-c34b-4efc-ba47-280acc3cf5b8", "2144a1ae-b9c4-48fc-ab44-c8be48745084", "d20678c6-6c5c-41fa-832f-a613c7916e88"]],
  ["port", "port_interp", "Interpretação de texto e tipologia", ["39e1f4cb-c0fd-4273-835f-32c51a89e4a1", "ce0bbb33-e785-48ba-8301-4017fd068b7b", "35639b2c-83e4-48a3-8bf8-7cf2f3501b02", "bedb9767-975b-473a-9112-d42be09d0b30", "9c766769-ba98-4c58-a9e9-f0d6b211de19", "a32cc862-41b2-40bc-97a7-76281c56fca7", "267dba64-9052-4270-92e8-5b1e1934ae7f", "afb6a875-8145-4557-ad33-1d708869e28f"]],
  ["port", "port_figuras", "Figuras de linguagem", ["dbfca11c-644b-4a23-a591-884017493640", "e2b9fa8b-22b0-400a-8df3-a4d3e431fa52", "03b0f94f-15b3-4226-ad48-4cbee74d476b"]],
  ["port", "port_pont", "Pontuação", ["e1cad586-253f-49ca-b101-012c262cfe4f"]],
  ["port", "port_sint", "Sintaxe: termos da oração e intercalação", ["2757c429-2dbd-4e0b-8038-b9ca0d6dbbc7", "74ccb125-e604-4322-a1a8-078ac48c9376"]],
  ["port", "port_red", "Redação oficial", ["203c9bba-5e87-422d-89ab-8e61be2461a9"]],
  ["adm", "adm_org", "Estruturas e departamentalização", ["7e54c7c3-7c41-4756-8659-16b7f6068466"]],
  ["adm", "adm_funcoes", "Planejar, organizar, dirigir e controlar", ["f7286f33-5f30-4c42-a34f-a85f7d3b9d86"]],
  ["adm", "adm_funcoes", "Eficiência, eficácia e efetividade", ["b4c6eabb-08ad-4256-a142-04f4e2bdcf79", "d5fc7c7f-b6eb-43b2-a188-e300f826757e", "9eb9626a-876b-40af-a372-3650a2c7fa58"]],
  ["adm", "adm_plan", "Processos, tempo e prioridades", ["055e1dc3-349e-4207-85b9-81c5f038a620", "62193992-4084-4863-8928-c10e7337934e"]],
  ["adm", "adm_org", "Hierarquia, delegação e descentralização", ["8347d47c-5201-405a-a19e-f4bf7a0f3a05"]],
  ["adm", "adm_ctrl", "Etapas e tipos de controle", ["e5a9e103-dc0a-4569-885a-34a6f3461618", "4dd7337e-5afb-4ddb-a3a7-54b0d6be9454"]],
  ["adm", "adm_plan", "Níveis estratégico, tático e operacional", ["2b176064-d5fa-472f-bff4-0703d7a09322", "c19941f7-8507-4c8d-a0c0-24918a3a3163"]],
  ["adm", "adm_funcoes", "Papéis, habilidades e níveis do administrador", ["9c86fe03-d441-4a70-9157-f75dfb4f057c"]],
  ["adm", "adm_plan", "Objetivos, metas e tipos de plano", ["3b271421-a12a-43f3-96ff-8d21f6095648"]],
  ["dadm", "dadm_org", "Organização administrativa", ["76fba60c-9437-4c7a-9816-c39f508fc165", "7d3bbca9-2c51-4d07-bc6f-ef9fee8d770c"]],
  ["dadm", "dadm_ag", "Agentes públicos", ["4bb88de8-8436-4f1c-b738-48a163deff1a", "ce151903-5f39-4897-96b9-786d3bab1250"]],
  ["dadm", "dadm_atos", "Atos administrativos", ["312f8e95-cc20-43af-b09e-d7130663d6c8", "b025fa9b-5708-43bc-80b9-1537b2252c58"]],
  ["dadm", "dadm_pod", "Poderes administrativos e poder de polícia", ["a314b8e0-bb6a-459a-ae81-066ecae506d0", "ad228e1e-e902-4c91-bcab-3781c27c1c93", "0d7001c0-7111-467b-9754-396d2ad04a26", "58187ab3-71af-4814-a534-907566fb64af"]],
  ["dadm", "dadm_princ", "Princípios da Administração Pública", ["0861c455-b3f6-40c5-8102-184f6e1b4058", "ca0cac33-3aef-46d6-b802-7d4df406c615"]],
  ["dadm", "dadm_resp", "Responsabilidade civil do Estado", ["4d17f4ba-2485-40e1-af41-0d55882c81a6", "eea5e009-e9de-47f2-9330-5a128fb67921"]],
  ["const", "const_dir", "Direitos e garantias fundamentais e remédios", ["b65c498a-ee6b-4d45-bedb-ee58a5267aa0", "e4ac50fc-5548-4115-b82d-94c90ca3d765"]],
  ["info", "info_win", "Linux", ["15a61791-2ee1-4402-b87e-96c15888faad"]],
  ["info", "info_win", "Atalhos e comandos", ["fc14c5bf-eabe-4132-bafe-553b4fae1e91"]],
  ["rl", "rl_comb", "Arranjo e combinação: grupos e comissões", ["62de5729-c423-48a6-b73e-85c96ac97da9"]],
  ["rl", "rl_comb", "Princípio multiplicativo e senhas", ["e6a2fbbb-ed57-44a3-a97c-68ad950eb6b0"]],
  ["rl", "rl_prop", "Negação de \"e\" e \"ou\" (De Morgan)", ["b50466ab-f3fa-4728-99a2-faf56b44c48c"]],
  ["rl", "rl_cond", "Negação da condicional", ["b945e43f-5aec-4c4c-9a96-b9fa842bd13d", "74aea849-3a3e-4cc0-be83-14736b26335a"]],
  ["rl", "rl_prop", "Quantificadores: todo, algum e nenhum", ["39849875-785f-4ae1-b7c4-1260b381a44f"]],
  ["rl", "rl_pct", "Média simples e ponderada", ["5157462a-b8ff-4e0b-a9f3-01ac14aa367b", "b6f4c1e4-7321-4299-8e86-a67267271117", "14c61df9-b4ca-40ac-9a55-8192017e7f51"]],
  ["rl", "rl_pct", "Gráficos e tabelas", ["76893082-7544-4682-a017-989c0cbe17a3"]],
  ["rl", "rl_comb", "Probabilidade", ["9c09d814-7051-47fd-94cf-e1ae54631920", "a9555d94-6b8d-4ec8-9f9b-d029ffa2464e"]],
  ["rl", "rl_seq", "Progressão aritmética (PA)", ["53dcaa3c-9e10-4a1b-b422-aed626685748", "1bd798b3-ca3b-4ce4-90ef-5b2f9199a1de"]],
  ["rl", "rl_seq", "Progressão geométrica (PG)", ["64b59af7-9f20-499c-8afb-cc0330df6626", "fd0fe9cc-26dc-4c9a-84fa-42cf03b0da5b"]],
  ["rl", "rl_prop", "Tabela-verdade, tautologia e contradição", ["2b42aa61-517d-4b6b-9699-cb9070207c10", "86f3b193-8aee-4765-8472-1031bfbc111c"]],
  ["acre", "acre_soc", "Povos e sociedade", ["14e005a7-8258-4d4a-9fa1-ad4ebd151c13"]],
  ["acre", "acre_soc", "População, cidades e indicadores", ["7cbf3c3a-172d-4159-8f69-ad8d4b0a58d3", "19298404-36d6-4418-bffa-4250e76c5c33"]],
  ["acre", "acre_geo", "Localização, fronteiras e fuso", ["428b9e05-36fd-4162-a8a1-bb21cafd93d6", "35a5c321-9290-4423-a489-d43fbc94d538"]],
  ["acre", "acre_geo", "Capital, municípios e regionais", ["b447bf4b-5378-49e4-8b72-c169b9d7fea5"]],
  ["acre", "acre_hist", "Tratados e incorporação ao Brasil", ["388de225-d8d9-400d-98f0-0e45171140f7", "6e8788e1-8a17-425b-8a4f-711cd10efaaa"]],
  ["acre", "acre_geo", "Rios e bacias", ["0dae7857-944c-4092-a318-a636413953a0"]],
  ["acre", "acre_eco", "Agropecuária, serviços e setor público", ["bb32d06d-83e8-4d8a-9d86-5b6504917eee"]],
  ["acre", "acre_hist", "De território a estado e autonomia", ["32b49aec-ab8e-48f1-802f-bc818a804647"]],
  ["acre", "acre_hist", "Gálvez, Plácido de Castro e a Revolução Acreana", ["399f0205-e437-4f03-88e9-2ed9fd8a4e52"]],
  ["ti", "ti_bd", "Modelo relacional e chaves", ["49656096-4c0e-450f-bffa-7f926b8fc9a6", "91acf980-0099-4652-8812-e1a20a1749d8"]],
  ["ti", "ti_meta", "O que são metadados", ["aee934ce-ffee-41f2-8cee-3b49b385a585"]],
  ["ti", "ti_meta", "Metadados na investigação", ["e59bdb0e-9cfe-4231-953a-2f5f8e724954"]],
  ["ti", "ti_org", "Cruzamento, gráficos e organização", ["353982ed-2e67-4a2d-88ea-177be97fff38"]],
  ["ti", "ti_org", "Duplicidade e qualidade", ["97a0e4e7-861d-4566-90a7-4872e0feb6a0"]],
  ["ti", "ti_seg", "Backup e continuidade", ["4cb07187-20f5-48f9-95df-3de26fcccc1c"]],
  ["ti", "ti_cripto", "Hash e integridade", ["b228a004-fa86-4f34-beac-66e6f3bfc496"]],
  ["ti", "ti_seg", "Autenticação e controle de acesso", ["6d27f33d-0374-40b3-a4a8-b9df215947bc"]],
  ["ti", "ti_so", "Permissões no Linux", ["f2015471-0006-43f0-a2f7-bbd63799a5a3"]],
];
const byId = new Map<string, { lid: string; topic: string; label: string }>();
for (const [lid, topic, label, ids] of groups) {
  for (const id of ids) byId.set(id, { lid, topic, label });
}
export const reviewedLessonTitles: Record<string, string> = {
  ana_conc: "Conceitos fundamentais",
  ana_org: "Organização e tratamento de dados",
  ana_cruz: "Cruzamento e comparação de informações",
  arq_info: "Gestão da informação arquivística (acesso, sigilo)",
  arq_pres: "Preservação e conservação",
  arq_dig: "Documentos digitais",
  arq_gest: "Gestão documental",
  arq_ciclo: "Ciclo de vida dos documentos (três idades)",
  arq_conc: "Conceitos fundamentais",
  cont_mov: "Análise de movimentações financeiras",
  cont_dem: "Demonstrações contábeis (BP, DRE, caixa e competência)",
  cont_mf: "Matemática financeira",
  cont_contas: "Contas contábeis (patrimoniais e de resultado)",
  cont_conc: "Conceitos fundamentais (patrimônio, ativo, passivo, PL)",
  probabilidade: "Probabilidade",
  leginst_lc: "Lei Orgânica da Polícia Civil do Acre (LC 129/2004)",
  leginst_est: "Estatuto dos Servidores do Acre (LC 39/1993)",
  leginst_lon: "Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023)",
  leginst_pccr: "Plano de Cargos, Carreiras e Remuneração (Lei 2.250/2009)",
  port_coesao: "Coesão textual",
  port_sem: "Semântica, ortografia e acentuação",
  port_coloc: "Colocação pronominal",
  port_conc: "Concordância verbal e nominal",
  port_reg: "Regência e crase",
  port_interp: "Interpretação de texto e tipologia",
  port_figuras: "Figuras de linguagem",
  port_pont: "Pontuação",
  port_sint: "Sintaxe: termos da oração e intercalação",
  port_red: "Redação oficial",
  adm_org: "Organização e estruturas organizacionais",
  adm_funcoes: "Funções administrativas e conceitos gerais",
  adm_plan: "Planejamento",
  adm_ctrl: "Controle",
  dadm_org: "Organização administrativa",
  dadm_ag: "Agentes públicos",
  dadm_atos: "Atos administrativos",
  dadm_pod: "Poderes administrativos e poder de polícia",
  dadm_princ: "Princípios da Administração Pública",
  dadm_resp: "Responsabilidade civil do Estado",
  const_adm: "Administração Pública e servidores (arts. 37 a 41)",
  const_ac: "Constituição do Acre: segurança pública e Polícia Civil",
  const_dir: "Direitos e garantias fundamentais e remédios",
  info_win: "Windows e atalhos",
  rl_comb: "Contagem e probabilidade",
  rl_prop: "Proposições e negação",
  rl_cond: "Condicionais e equivalências",
  rl_pct: "Porcentagem, razão e proporção",
  rl_seq: "Sequências e calendário",
  acre_soc: "Povos e sociedade",
  acre_geo: "Geografia do Acre",
  acre_hist: "História do Acre",
  acre_eco: "Economia e integração",
  ti_bd: "Bancos de dados",
  ti_meta: "Metadados",
  ti_org: "Organização e tratamento de informações digitais",
  ti_seg: "Segurança da informação",
  ti_cripto: "Criptografia, hash, blockchain e perícia digital",
  ti_so: "Sistemas operacionais e aplicativos",
};
export function reviewedPcacQuestion(q: Question) {
  if (q.source !== "curated" || !(q.isOriginal || q.board?.startsWith("AUTORAL"))) return undefined;
  if (!q.syllabusTopicId || !pcacSyllabusSubjects[q.syllabusTopicId]) return undefined;
  const row = byId.get(q.id);
  return row && row.lid === pcacSyllabusSubjects[q.syllabusTopicId] && row.label === q.testedTopic ? row : undefined;
}

// Variantes do mesmo exercício, em ordem de preferência. Não unificar IDs nem respostas.
const variants = [
  ["83d34d03-572f-46e6-8df8-c3f348a97b02","2f6830ab-1d68-46f2-8441-cb122f4a82f3"],
  ["4fb15cd6-9ec1-489d-bd7c-49eb882ee3f1", "fd929e18-e74a-4e2e-b5fa-1695cb9d4452"],
  ["1f82f8f2-75f3-41a1-8974-6a58f7a7cce4", "d86eab7a-80b9-4299-b0b9-7a04e605b926"],
  ["0454929b-58ea-4ed0-8efa-c6d90b4b374b", "da5433fa-7250-41af-b593-0073b970bef3"],
  ["d25e0fd0-c21b-40b5-b72d-b223d240d8f3", "fe93935d-3e23-4583-8c59-4043993d9723", "8f020272-4fdc-49ca-8fad-12d55afd03a0"],
  ["5157462a-b8ff-4e0b-a9f3-01ac14aa367b", "14c61df9-b4ca-40ac-9a55-8192017e7f51"],
];
export function distinctReviewedPcac<T extends Question>(pool: T[]): T[] {
  const available = new Set(pool.filter(q => reviewedPcacQuestion(q)).map(q => q.id));
  const skip = new Set<string>();
  for (const ids of variants) {
    const present = ids.filter(id => available.has(id));
    for (const id of present.slice(1)) skip.add(id);
  }
  return skip.size ? pool.filter(q => !skip.has(q.id) || !reviewedPcacQuestion(q)) : pool;
}

// O Anexo III de Oficial Investigador não enumera estas aulas como tópicos autônomos.
// Elas permanecem disponíveis, sem aumentar a prioridade dos tópicos do edital.
const additionalLessons = new Set([
  "const_dp", "const_os", "comb", "cont_pericia", "ti_ia", "ti_leis", "port_red",
]);
export const isSupplementaryLesson = (id: string) => id.startsWith("+") || additionalLessons.has(id);

// O painel consulta as primeiras respostas em ordem cronológica.
// A identidade de exibição não modifica registros de resposta ou gabaritos.
const variantIdentity = new Map(variants.flatMap(ids =>
  ids.map(id => ["curated_question_catalog:" + id, "curated_question_catalog:" + ids[0]] as const)
));
export const reviewedProgressIdentity = (identity: string) => variantIdentity.get(identity) ?? identity;
