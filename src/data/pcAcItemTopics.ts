/** Liga cada item numerado do Anexo III (edital 001/2026, Oficial Investigador) ao assunto da Área de estudo
 * que o ensina. A posição na lista é o índice do item (0 = item 1). Vazio = ainda sem assunto próprio. */
export const PCAC_ITEM_TOPICS: Record<string, string[]> = {
  portugues: ["port_interp", "port_interp", "port_interp", "port_interp", "port_interp", "port_sem", "port_sem", "port_sem", "port_sem", "port_sint", "port_conc", "port_reg", "port_sint", "port_reg", "port_interp", "port_sem", "port_interp"],
  "raciocinio-logico": ["rl_pct", "rl_prop", "rl_prop", "rl_prop", "rl_cond", "rl_prop", "rl_seq", "rl_seq", "rl_conj", "rl_conj", "rl_comb", "rl_comb", "rl_pct", "rl_pct", "rl_pct"],
  informatica: ["info_win", "info_win", "info_word", "info_excel", "info_word", "info_net", "info_net", "info_net", "info_seg", "info_seg"],
  "realidade-acre": ["acre_hist", "acre_hist", "acre_geo", "acre_soc", "acre_hist", "acre_eco", "acre_soc"],
  "nocoes-constitucional": ["const_pf", "const_dir", "const_adm", "const_seg", "const_ac"],
  "nocoes-penal-processual": ["penal_crime", "penal_crime", "penal_esp", "penal_esp", "penal_esp", "penal_esp", "penal_func", "penal_func", "penal_leis", "penal_leis", "penal_ip", "penal_prova", "penal_prova", "penal_prova", "penal_pris"],
  "nocoes-administrativo": ["dadm_princ", "dadm_org", "dadm_pod", "dadm_atos", "dadm_ag", "dadm_resp", "dadm_imp"],
  "legislacao-institucional-nocoes": ["leginst_lon", "leginst_lc", "leginst_pccr", "leginst_est"],
  "contabilidade-analise-financeira": ["cont_conc", "cont_contas", "cont_escrit", "cont_dem", "cont_mf", "cont_banco", "cont_mov"],
  estatistica: ["conceitos", "frequencias", "tendencia", "dispersao", "posicao", "probabilidade", "correlacao", "series", "series"],
  arquivologia: ["arq_conc", "arq_ciclo", "arq_gest", "arq_pres", "arq_dig", "arq_info"],
  "tecnologia-informacao-seguranca": ["ti_conc", "ti_so", "ti_plan", "ti_bd", "ti_redes", "ti_seg", "ti_meta", "ti_org"],
  "analise-dados": ["ana_conc", "ana_org", "ana_cruz", "ana_tempo", "ana_vinc", "ana_com", "ana_geo", "ana_met", "ana_prod", "ana_prot"],
  "nocoes-administracao": ["adm_funcoes", "adm_org", "", "adm_qual", "", "adm_qual"],
};
