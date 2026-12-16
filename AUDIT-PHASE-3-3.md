# Fase 3.3 — laboratório de pronúncia

**Candidato 2.2.0 · 16 de Dezembro de 2026.** Base: fase 3.2, commit `6f9e40657bec4f22542a4331a1f740ce131decf8` (PR #12). Proposta separada; não publicar directamente na main.

## Implementação

- Laboratório acessível a partir do percurso, estatísticas e descoberta da lição; filtros por nível e lição, navegação pelas cinco expressões, texto português e tradução francesa, duas velocidades (0,65 e 0,86) e auto-avaliação sem classificação.
- Síntese exclusivamente com vozes declaradas locais pela API do navegador. Prioridade pt-AO, pt-PT, pt-BR. As duas últimas são explicitamente identificadas como sotaques de substituição. Sem voz, o texto continua disponível.
- Microfone solicitado exclusivamente por acção explícita; captura até 12 segundos, paragem manual, reprodução local e eliminação. A troca de expressão, saída, ocultação da página e abertura do perfil encerram o microfone e descartam o áudio; pedidos pendentes são invalidados. Foi reforçado também o gravador já existente nas lições.
- Não introduz campos, migração, contas, dependências, API de reconhecimento ou envio de voz. O laboratório não atribui XP, nem altera sessões ou prazos de revisão. O currículo e as chaves mantêm-se exactamente iguais à fase 3.2.
- Service worker v8: 14 recursos, incluindo `pronunciation.js`.

## Verificação executada

Python/Playwright com Chromium headless, servidor HTTP local, microfone virtual e vozes de síntese simuladas; sem contas reais. Após correcção de um evento de vozes disparado antes da inicialização de app.js, as seis suites anteriores foram repetidas. O teste novo teve correcções no próprio código de teste (CSP, fixture de perfil e referência após reload) e foi novamente executado até passar.

| Comando | Código final | Cobertura verificada |
| --- | ---: | --- |
| `python3 tests/audit.py` | 0 | Onboarding, perfil, cinco níveis, 250 lições, 1.250 exercícios reais, progresso, dicas, léxico e retoma offline |
| `python3 tests/assessment.py` | 0 | 100 perguntas reais nos cinco níveis, avaliação, diagnósticos, retoma e exportação/importação, sincronização simulada |
| `python3 tests/quality.py` | 0 | 1.250 entradas, 593 variantes, CSP, 20 combinações e quiz, microfone virtual, vozes locais, cache e concorrência |
| `python3 tests/release.py` | 0 | 2.2.0 em /lusoflow/, PWA, cache, XP, avaliação e retoma offline |
| `python3 tests/editorial.py` | 0 | 250 lições reconstruídas, 49 alterações editoriais documentadas, 593 variantes, 20 desafios |
| `python3 tests/srs.py` | 0 | Intervalos adaptativos, calendário, erros, recuperação, justiça da fila, XP e retoma |
| `python3 tests/pronunciation.py` | 0 | 1.250 expressões renderizadas, prioridade vocal, fallback, gravação, limite de tempo, privacidade, cinco larguras, retoma offline |

O teste específico confirmou prioridade pt-AO > pt-PT > pt-BR, rejeição de voz remota, velocidades, tradução visível nos 1.250 itens, ausência de pedido de microfone à entrada, gravação reproduzível com microfone virtual, paragem manual e automática, faixas encerradas, revogação da URL blob, eliminação ao mudar de expressão e ocultar a página, permissão negada e recuperável, permissão tardia após saída, igualdade exacta do perfil e do calendário antes/depois, recarregamento offline, ausência de pedidos externos HTTP e erros JavaScript não tratados.

## Limites e próximos passos

- Não existem gravações humanas angolanas novas nesta proposta. Uma etiqueta de idioma fornecida pelo sistema não certifica a qualidade do sotaque. Testes de vozes simuladas verificam a selecção, não a fonética.
- O microfone virtual comprova o fluxo de gravação e reprodução, não qualidade acústica em aparelhos físicos. Testar em Safari, Firefox e Android/iOS reais; a API e as vozes instaladas variam e podem exigir autorização.
- Não há pontuação automática ou reconhecimento de fala. Uma avaliação pedagógica por falantes angolanos, incluindo diversidade regional, e eventual corpus de áudio licenciado com autorização expressa são trabalhos futuros.
