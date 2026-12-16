# LusoFlow — Auditoria final da Fase 2.8

**Data:** 16 de Dezembro de 2026 (Angola)  
**Base:** PR #8, commit `1a8b1e4a84f3e2b8f6603ce2590fc4dfe31ddfca`  
**Estado:** candidato a publicação, mantido numa branch separada.

## Âmbito e resultados

| Área | Verificação efectuada | Resultado |
| --- | --- | --- |
| Currículo | 250 lições, 1.250 entradas, 553 variantes, sem colisões normalizadas de opções dentro da lição | Aprovado |
| Qualidade linguística | Leitura de uma amostra de 100 entradas (20 lições, uma por objectivo em cada nível); correcção da explicação B2 da chave 1102 | Revisão amostral, não certificação |
| Compatibilidade | SHA-256 do mapeamento completo ID/chave/nível/PT/FR antes e depois: `5a8c62c4075a9783f82725ff618b2f8e645f1f137486fd8c062771d8e962caff` | Idêntico |
| Segurança e privacidade | CSP impede script externo e ligação não autorizada; nome com caracteres HTML é mostrado como texto; importação descarta campos extra; modo normal sem pedidos HTTP externos no percurso testado | Aprovado nos casos testados |
| Dados locais | Eliminação com confirmação, outras chaves preservadas; separador desactualizado não sobrescreve a alteração de outro separador após receber o evento de armazenamento | Aprovado |
| Áudio | Selecção de voz local portuguesa; voz remota rejeitada; saída da lição encerra faixas de microfone virtual | Aprovado |
| Acessibilidade | Nomes de controlos, foco no título, navegação activa, barras de progresso e 20 combinações de rota/viewport (320, 375, 768, 1.024 e 1.440 px) | Aprovado nos casos testados |
| Interface | Inspecção visual do percurso em 390 e 1.280 px e de uma avaliação em desktop | Sem sobreposição aparente nas capturas inspeccionadas |
| PWA e dados | 12 URLs em cache; falha HTTP 503 na actualização não invalida currículo offline; revalidação de fundo limitada a uma vez em 24 h | Aprovado |
| Desempenho | 584.864 bytes (~571 KiB) de recursos locais somados, antes de compressão, incluindo o service worker | Medido; não equivale a bytes transferidos ou Lighthouse |
| Extensão de IA | Tutor opcional desactivado; sem chave de API, dependência de IA ou chamadas durante o teste local | Aprovado em modo local |

## Correcções

1. Restrição de origens no HTML, política de referência, descrição da página; sem permitir `unsafe-eval`.
2. Validação e cópia explícita dos campos de perfil, histórico, rascunhos e avaliações; limite de 10 MB por importação; exclusão local confirmada.
3. Aviso e bloqueio de gravação de perfil obsoleto após alterações noutro separador.
4. Selecção exclusiva de vozes locais pt-AO/pt-PT/pt-BR, fallback para transcrição e encerramento imediato da gravação ao navegar ou ocultar a página.
5. Foco nos títulos, controlos e progresso identificados, contrastes do acento, dimensão de navegação e carregamento de fonte com fallback.
6. Cache de versão 5 e revalidação diária, conservando o cache anterior se a descarga falhar.
7. Correcção textual da explicação B2 da chave 1102 sem alterar frase, tradução ou ID.

## Reproduzir os testes

Executado com Python/Playwright e Chromium headless, servidor HTTP local temporário, microfone virtual e Supabase simulado. Em ambiente próprio:
```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/audit.py
python3 tests/assessment.py
python3 tests/quality.py
```

O executável local foi indicado com `CHROME=/tmp/chromium`; as três baterias finais terminaram com código 0. Nas tentativas anteriores, três asserções de teste foram ajustadas: espera por função (CSP impede avaliação de strings), comparação de ordem de propriedades JSON (a sanitização conserva valores mas reordena campos) e distinção entre tentativa bloqueada e pedido de rede efectivo. Foi repetida a regressão sobre os ficheiros finais.

## Limites e critérios da etapa 2.9

- O conteúdo foi validado estruturalmente na íntegra e linguisticamente por amostragem. É necessária revisão por docentes/falantes de português de Angola e francês para uma validação pedagógica independente. Não é certificação QECR.
- A bateria usa Chromium; Firefox, Safari/iOS, telemóveis físicos, instalação PWA nativa, pronúncia de vozes pt-AO e testes com leitores de ecrã reais não foram verificados.
- CSP ainda aceita script inline devido aos eventos HTML existentes. Não é uma auditoria de penetração nem declaração de conformidade WCAG. Para endurecimento futuro, migrar eventos inline para listeners e restringir a política; o armazenamento local não é encriptado.
- Sincronização Supabase permanece desactivada. A validação usa respostas simuladas e não verifica isolamento de contas reais. A eliminação local não elimina contas remotas; manter o serviço desactivado até avaliar a política de privacidade, a eliminação remota e as regras de acesso.
- A protecção de separadores não substitui transacções nem resolve alterações simultâneas antes de receber o evento. Usar um separador por perfil.
- Na etapa 2.9, integrar as branches encadeadas somente após autorização, retirar o aviso de branch de desenvolvimento, confirmar a versão publicada e executar teste de fumo no GitHub Pages, incluindo offline após primeiro carregamento. Não publicar nesta etapa.

## Logs finais

### audit.py

```text
PASS onboarding, avatars, adaptive placement, escapes
PASS recording (virtual microphone), beginner quiz, final answer autosave
PASS profile editing, level persistence, priority, search
PASS responsive layouts
PASS all 1250 prompts via DOM, validation, XP, totals
PASS revision, streak, export, invalid/valid import, offline reload
PASS v1 migration, storage quota, missing audio, hints, blank input, exit
PASS simulated signup, sign-in, push, pull, deduplication
PASS offline resume, single XP credit, review, restart, corrupt draft, alternatives
PASS background cache refresh
PASS legacy mapping, reordered curriculum, rejection of malformed lessons
PASS Pré-A1 order for all goals, six-lesson migration, offline resume, 70 tips and reviews at 320px
PASS A1 goals, offline transitions, original XP, fifth answer, 160 error explanations and reviews
PASS A2 offline from 3400 to 3450 XP, 210 tips and reviews, lexicon, goals and transition to B1
PASS B1 offline from 5900 to 5950 XP, 260 tips and reviews, lexicon, goals and transition to B2
PASS B2 offline from 8900 to 8950 XP, 360 tips and reviews, lexicon, goals and transition to final statistics
PASS real 250 lessons, 1250 prompts, lexicon, legacy draft, persistence
```

### assessment.py

```text
PASS 125 random balanced plans, unique keys, five modes and four goals
PASS offline cache, interrupted assessment, transcript flag and completed result persistence
PASS 100 real prompts through rendered controls, five perfect assessments, no lesson XP
PASS 80% with weak skill fails, four explanations and targeted lesson links
PASS zero score, 20 corrections and five viewport widths
PASS missing speech synthesis falls back to marked transcript
PASS exact threshold, malformed records, merge/deduplication, confirmed discard
PASS actual export/import into isolated browser
PASS simulated sync combines histories without duplicates
```

### quality.py

```text
PASS PWA shell, 12 cached URLs, 584864 bytes of first-party assets
PASS all 1250 entries, 250 lessons, 553 variants, zero normalised option collisions
PASS CSP blocks external script and unapproved connection
PASS malicious-looking name escaped, extraneous profile fields discarded, active navigation + heading focus
PASS named controls and no horizontal overflow on 20 route/viewport combinations + quiz
PASS navigation immediately releases virtual microphone tracks
PASS local-only Portuguese voice selection and rejection of remote voice
PASS stale-tab write protection and reload recovery
PASS failed refresh preserves 1250-entry offline shell
PASS cancel and confirm local data deletion, unrelated data preserved
PASS no external HTTP requests during default local workflow
```
