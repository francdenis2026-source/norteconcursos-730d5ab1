#!/usr/bin/env python3
"""Legislação Institucional: Lei 14.735/2023 (Lei Orgânica Nacional das Polícias Civis), só dispositivos lidos literalmente no Planalto
(https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm, até o art. 33) em 04/12/2026.
python3 scripts/content-leginst-1.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar, lei
qlib.LEI = [lei("Lei 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)", "arts. 8º, 19, 20, 22, 26 a 28", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm")]
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao texto da lei; veja a regra no gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)
L = "leginst_lon"
Qs(L, "Segundo o art. 19 da Lei 14.735/2023, os cargos das polícias civis são:",
   "delegado de polícia, oficial investigador de polícia e perito oficial criminal (este se o órgão central de perícia oficial de natureza criminal integrar a estrutura da polícia civil)",
   ["apenas delegado e escrivão", "delegado, escrivão, agente e papiloscopista, sem outros", "somente delegado e perito", "delegado, comissário e inspetor"],
   ["Art. 19: a polícia civil é composta pelos cargos de delegado de polícia, oficial investigador de polícia e perito oficial criminal, este último quando o órgão central de perícia oficial de natureza criminal integrar a estrutura da polícia civil.", "Todos são cargos de nível superior, permanentes e típicos de Estado (§ 1º)."], "Cargos: delegado (I), oficial investigador (II), perito oficial criminal (III).", "Os cargos do art. 19.")
Qs(L, "Para ingresso no cargo de oficial investigador de polícia (art. 20, § 1º, da Lei 14.735/2023), exige-se diploma de:",
   "graduação em qualquer área, reconhecido pelo Ministério da Educação",
   ["bacharelado em Direito, apenas", "ensino médio completo, apenas", "curso técnico em segurança pública", "doutorado em ciências policiais"],
   ["Art. 20, § 1º: para o cargo de oficial investigador de polícia, exige-se diploma de graduação, em qualquer área, devidamente reconhecido pelo Ministério da Educação."], "Oficial investigador: graduação em qualquer área (MEC).", "O requisito de escolaridade do oficial investigador.")
Qs(L, "Entre os requisitos gerais de ingresso nas polícias civis (art. 20 da Lei 14.735/2023) estão:",
   "ser brasileiro, ter 18 anos completos, estar quite com as obrigações eleitorais e militares e ter capacidade física e mental compatível",
   ["ser estrangeiro residente há 5 anos", "ter, no mínimo, 25 anos", "ter servido às Forças Armadas, obrigatoriamente", "ter nível técnico apenas"],
   ["Art. 20, caput: brasileiro, 18 anos completos, quitação com as obrigações eleitorais e militares e capacidade física e mental, além de concurso público."], "Ingresso: brasileiro, 18 anos, quite com eleitoral e militar, capacidade física e mental.", "Os requisitos gerais do art. 20.")
Qs(L, "Para ingresso no cargo de delegado de polícia (art. 20, § 3º, da Lei 14.735/2023), exigem-se o bacharelado em Direito e:",
   "três anos de atividade jurídica ou policial, comprovados na posse",
   ["cinco anos de atividade, comprovados na inscrição", "um ano de atividade jurídica", "mestrado em Direito", "nenhuma experiência"],
   ["Art. 20, § 3º: bacharelado em Direito e três anos de atividade jurídica ou policial, a ser comprovada na posse (§ 5º)."], "Delegado: Direito + 3 anos de atividade jurídica ou policial (na posse).", "O requisito do cargo de delegado.")
Qs(L, "O Delegado-Geral da Polícia Civil, nos termos do art. 8º da Lei 14.735/2023, é nomeado:",
   "pelo Governador, entre delegados de polícia da classe mais elevada da carreira",
   ["pelo Ministro da Justiça", "por eleição direta entre todos os policiais", "pelo Ministério Público", "pelo Presidente do Tribunal de Justiça"],
   ["Art. 8º: o Delegado-Geral de Polícia Civil é nomeado pelo governador, entre delegados de polícia da classe mais elevada da carreira."], "Delegado-Geral: nomeado pelo governador entre delegados da classe mais elevada.", "A nomeação do Delegado-Geral.")
Qs(L, "Segundo a Lei 14.735/2023, o oficial investigador de polícia exerce suas atribuições:",
   "sob a determinação ou coordenação do delegado de polícia",
   ["com autonomia para presidir o inquérito policial", "sob a direção do Ministério Público", "sem qualquer subordinação funcional", "sob a coordenação do perito"],
   ["Art. 26: o delegado de polícia preside o inquérito policial, com isenção e autonomia. Art. 27: o oficial investigador atua sob determinação ou coordenação do delegado. Art. 28: o perito atua sob requisição do delegado, com autonomia técnica."], "Delegado preside o inquérito; oficial investigador atua sob sua determinação; perito, com autonomia técnica.", "A atuação do oficial investigador.")
Qs(L, "Durante o curso de formação de caráter eliminatório, o aluno-policial tem direito a ajuda de custo de, no mínimo (art. 22 da Lei 14.735/2023):",
   "50% da remuneração inicial do cargo",
   ["100% da remuneração inicial", "20% da remuneração inicial", "30% do salário mínimo", "não tem direito a ajuda de custo"],
   ["Art. 22: durante o curso de formação, o aluno-policial tem direito a ajuda de custo de, no mínimo, 50% da remuneração inicial do cargo."], "Curso de formação: ajuda de custo de no mínimo 50% da remuneração inicial.", "O valor mínimo da ajuda de custo.")
salvar()
