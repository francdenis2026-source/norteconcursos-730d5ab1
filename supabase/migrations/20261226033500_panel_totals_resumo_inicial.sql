-- Já aplicada no banco em 26/12/2026. Resumo inicial do Painel do Investigador, só com a quantidade de questões
-- (t = total, h = já caíram em prova). Serve de base para contas sem resumo; o site o atualiza sozinho
-- quando o administrador abre o Painel. Não sobrescreve um resumo que já exista.
insert into public.panel_totals (user_id, data)
select r.user_id, '{"contabilidade-analise-financeira":{"t":855,"h":329},"tecnologia-informacao-seguranca":{"t":644,"h":213},"estatistica":{"t":705,"h":151},"arquivologia":{"t":342,"h":121},"nocoes-administracao":{"t":305,"h":118},"analise-dados":{"t":227,"h":21},"informatica":{"t":946,"h":474},"portugues":{"t":1581,"h":1027},"raciocinio-logico":{"t":932,"h":490},"realidade-acre":{"t":166,"h":14},"nocoes-penal-processual":{"t":1417,"h":695},"legislacao-institucional-nocoes":{"t":273,"h":8},"nocoes-constitucional":{"t":1053,"h":384},"nocoes-administrativo":{"t":957,"h":329}}'::jsonb
from public.user_roles r where r.role = 'admin'
on conflict (user_id) do nothing;
