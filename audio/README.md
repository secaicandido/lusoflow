# Áudio de reserva do LusoFlow

A aplicação usa a síntese local do navegador quando disponível. A alternativa consiste em MP3 de frases fixas do curso, preparados antecipadamente. **A voz sintética é de Portugal (pt-PT).** Serve de apoio e não representa a pronúncia de Angola. A revisão linguística por falantes de Angola continua necessária.

## Dados, origem e carregamento

- Os 58 grupos `c0` a `c57` cobrem as 1 450 entradas de `cours.js`, pela chave permanente. Os cinco grupos `d0` a `d4` contêm as três falas, o ditado e a pergunta de cada um dos 24 diálogos.
- O ficheiro `d4` contém 20 excertos e os restantes contêm 25 cada. São 16 675 108 bytes no conjunto, entre 143 121 e 377 975 bytes por pedido. A instalação da aplicação não os descarrega em bloco.
- O leitor pede um ficheiro da própria origem, sem credenciais, quando a voz local falha. O alojamento recebe o pedido do grupo como qualquer pedido de recurso estático. O texto, as respostas, o perfil e as gravações do aluno não fazem parte do pedido.
- A cache `lusoflow-audio-pt-pt-1` é independente da cache da aplicação. Sem acesso à cache, ainda é possível escutar em linha. A limpeza dos dados do site ou a falta de espaço pode retirar a cópia local.

## Como verificar e gerar

A partir da raiz, com Python 3 e Node.js, executa `python3 tools/audio.py` para validar os textos, os limites dos excertos e os cabeçalhos. O comando sem argumentos apenas verifica. Com Playwright e os três motores instalados, executa `python3 tests/audio.py`. O teste também descodifica os 1 570 excertos no Chromium e procura sinal em cada um. A presença de sinal não certifica a pronúncia.

A geração é opcional e ocorre fora da aplicação. Usámos Piper TTS 1.9.2, ONNX Runtime 1.32.0 em CPU, FFmpeg com libmp3lame, áudio mono a 22 050 Hz e 40 kbit/s. A [ficha da voz Tugão medium](https://huggingface.co/rhasspy/piper-voices/blob/main/pt/pt_PT/tug%C3%A3o/medium/MODEL_CARD) identifica a língua pt-PT e o conjunto de treino CC0. O modelo e o motor de síntese não são distribuídos nesta pasta.

Para regenerar, guarda o [modelo e o respectivo JSON](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_PT/tug%C3%A3o/medium) fora da raiz pública, lado a lado. O script verifica os dois SHA-256 antes de gerar. Usa um ambiente virtual com FFmpeg disponível.

```sh
python3 -m pip install piper-tts==1.9.2 onnxruntime==1.32.0
python3 tools/audio.py --model ../pt_PT-tugão-medium.onnx --jobs 2
```

A síntese pode variar entre execuções. Para publicar áudio alterado, incrementa a versão da pasta e da cache em `speech.js` e actualiza `OUT` em `tools/audio.py`. Confirma os totais no gerador e no teste se mudares o número de expressões.

## Formato dos grupos

Os primeiros quatro bytes indicam o tamanho em bytes do índice JSON (inteiro sem sinal, little-endian). O índice UTF-8 contém pares de texto e tamanho do MP3. Seguem-se os MP3 na ordem do índice. O leitor confirma os limites e exige a correspondência exacta da frase antes de a reproduzir. Assim evita tocar uma frase antiga quando o currículo muda.
