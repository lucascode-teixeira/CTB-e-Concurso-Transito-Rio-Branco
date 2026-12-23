# CTB e Concurso Trânsito — Rio Branco/AC

Aplicação de estudos para concurso público de fiscalização de trânsito em Rio Branco/AC. O projeto agora tem uma base **Django** para desenvolvimento local, além da versão estática original que ainda pode ser publicada no GitHub Pages.

## Executar com Django

Requer Python 3.12 ou mais recente. No Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Abra http://127.0.0.1:8000/. A página inicial Django é servida pela view em `estudos/views.py`. O template `estudos/templates/estudos/index.html` reúne as seções parciais e usa `base.html` como estrutura comum; os estilos e scripts ficam em `estudos/static/estudos/`. A configuração do projeto fica em `config/` e o banco local é SQLite (`db.sqlite3`).

O arquivo `.venv/` contém as dependências da máquina e não deve ser enviado ao Git; `requirements.txt` registra as bibliotecas Python.

## O que tem

- **Hoje** — progresso, acertos em questões e revisões vencendo (revisão espaçada de 1, 7 e 30 dias).
- **CTB** — capítulos da Lei nº 9.503/1997 com marcação *visitado/estudado*, ligando para o texto compilado oficial do Planalto: https://ctbdigital.com.br/artigo/art1/
- **Questões** — questões reais de concursos, com banca/ano/cargo e gabarito conferido na legislação (enunciados resumidos para estudo, com link para a prova completa). Questão sem verificação não entra na lista.
- **Matérias** — conteúdo programático do Edital nº 001/2024 SEAD/DETRAN-AC (Instituto AOCP): Português, Raciocínio Lógico, Informática, Realidade do Acre (História e Geografia), Direito Constitucional/Administrativo e Conhecimentos Específicos, com treino de redação.
- **Edital** — área para anexar o PDF do edital e consultar na própria página (o arquivo fica só no navegador; nada é enviado a servidor).
- **Cronograma** — plano gerado a partir de horas/dia, dias/semana e semanas do ciclo, com distribuição proporcional ao peso das matérias no edital.
- **Diário e notícias** — atalhos para o Diário Oficial do Estado do Acre (https://diario.ac.gov.br/), buscas filtradas por *concurso/DETRAN/edital* e fontes de notícias. A edição mais recente deve ser consultada no portal oficial.

Todo o progresso (marcações, respostas, revisões, plano, rascunho de redação) é salvo no `localStorage` do navegador — funciona offline depois do primeiro carregamento, exceto os links externos oficiais.

## Como publicar no GitHub Pages

1. Para manter a publicação estática atual, envie `index.html`, `styles.css`, `app.js`, `README.md` e `.nojekyll` para a branch principal. A estrutura Django ainda não é hospedada pelo GitHub Pages.
2. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Aguarde a publicação e acesse a URL do Pages do repositório.

## Como atualizar

- **Nova questão:** para a versão Django, edite o array `QUESTIONS` em `estudos/static/estudos/js/app.js`. Inclua apenas questões reais e verificáveis, com `src` (banca · ano · cargo), alternativas, `ans` (índice da correta, começando em 0) e `why` citando o artigo/resolução do gabarito. A cópia estática na raiz ainda usa `app.js`.
- **Novo edital:** atualize a referência na aba Edital e, se o conteúdo programático mudar, ajuste os arrays `SUBJECTS` e `ROTATION`.
- **Estilos:** ajuste `estudos/static/estudos/css/styles.css` para Django; `styles.css` na raiz pertence à publicação estática.
- **Diário Oficial:** consulte a edição atual na fonte oficial, acessível pela aba Diário.
- **CTB:** o texto não é copiado para cá — a página direciona para a fonte externa indicada acima.

## Limitações da versão estática

- Sem backend: o Diário Oficial e as notícias **não são baixados/filtrados automaticamente**; a página oferece links oficiais e buscas prontas. Monitoramento automático com alerta (ex.: WhatsApp) exige um serviço externo/agendado.
- O progresso é local por navegador/dispositivo (não sincroniza entre celular e computador).
- O PDF do edital anexado não persiste após fechar a aba (limitação de segurança do navegador); apenas nome/data ficam registrados.

## Fontes

- CTB Digital: https://ctbdigital.com.br/
- Edital nº 001/2024 SEAD/DETRAN-AC e conteúdo programático — Instituto AOCP (concurso DETRAN-AC 2024, Agente de Autoridade de Trânsito)
- Prova completa DETRAN-AC/AOCP 2024: https://www.magnaconcursos.com/questoes/concursos/detran-ac-aocp-2024/agente-autoridade-transito
- Diário Oficial do Estado do Acre: https://diario.ac.gov.br/

Projeto pessoal de estudos. Confira sempre a legislação vigente na fonte oficial.
