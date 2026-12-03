# Clínica Saúde +

Site de agendamento de consultas, feito como Trabalho Final de **Interface Homem-Máquina** (IF Baiano, Campus Guanambi, turma 2ADS).
Usa só **HTML, CSS e JavaScript puro**, sem frameworks nem templates, como o trabalho exige.

---

## Divisão da equipe (1 página por membro)

| Membro | Página | Arquivos que transcreve |
|---|---|---|
| **Membro 1** | Home | `index.html` · `assets/css/estilo.css` · `assets/css/home.css` · `assets/scripts/script.js` · `assets/scripts/home.js` |
| **Membro 2** | Login | `pages/login.html` · `assets/css/login.css` · `assets/scripts/login.js` |
| **Membro 3** | Cadastro | `pages/cadastro.html` · `assets/css/cadastro.css` · `assets/scripts/cadastro.js` |
| **Membro 4** | Agendamento | `pages/agendamento.html` · `assets/css/agendamento.css` · `assets/scripts/agendamento.js` |
| **Membro 5** | Confirmação + Meus Agendamentos | `pages/meus-agendamentos.html` · `assets/css/meus-agendamentos.css` · `assets/scripts/meus-agendamentos.js` |

### Arquivos compartilhados
- **`estilo.css` e `script.js` (Membro 1):** cabeçalho, rodapé, botões, campos, validações e aviso. Todas as páginas usam esses dois arquivos, então o Membro 1 deve subir eles **primeiro**.
- **`login.css` (Membro 2):** o Cadastro (Membro 3) reaproveita esse layout. O Membro 2 sobe antes do Membro 3.
- **Ícones e logo (`assets/images/`):** podem ser enviados por qualquer membro no primeiro commit.
- **Cabeçalho e rodapé:** cada membro copia o cabeçalho (`<header>`) e o rodapé (`<footer>`) padrão na própria página. Os caminhos mudam: `../` dentro de `pages/`.

### Ordem sugerida para subir no GitHub
1. Membro 1: estrutura de pastas, `estilo.css`, `script.js` e `assets/images/`
2. Membro 1: `index.html`, `home.css`, `home.js`
3. Membro 2: login
4. Membro 3: cadastro
5. Membro 4: agendamento
6. Membro 5: meus agendamentos

---

## Estrutura de pastas

```
/clinica-saude-mais
│
├── index.html                      (Membro 1)
├── README.md
│
├── /pages
│   ├── login.html                  (Membro 2)
│   ├── cadastro.html               (Membro 3)
│   ├── agendamento.html            (Membro 4)
│   └── meus-agendamentos.html      (Membro 5)
│
└── /assets
    ├── /css
    │   ├── estilo.css              (Membro 1, global)
    │   ├── home.css                (Membro 1)
    │   ├── login.css               (Membro 2)
    │   ├── cadastro.css            (Membro 3)
    │   ├── agendamento.css         (Membro 4)
    │   └── meus-agendamentos.css   (Membro 5)
    ├── /scripts
    │   ├── script.js               (Membro 1, global)
    │   ├── home.js                 (Membro 1)
    │   ├── login.js                (Membro 2)
    │   ├── cadastro.js             (Membro 3)
    │   ├── agendamento.js          (Membro 4)
    │   └── meus-agendamentos.js    (Membro 5)
    └── /images
        ├── logo.svg
        ├── medica.png              ← EXPORTAR DO FIGMA (ver abaixo)
        └── /icons                  (ícones SVG)
```

### ⚠ Imagem da médica
Exporte a foto da Home direto do Figma:
1. Selecione a camada **"24 1"** no frame *Desktop - 1*
2. Clique em **Export → PNG**
3. Salve como `assets/images/medica.png`

Sem a imagem, aparece um fundo em degradê no lugar da foto.

---

## Padrão do projeto

- **Classes:** padrão **BEM em português**: `bloco__elemento--modificador`
  Ex.: `campo`, `campo__input`, `campo--erro`, `cartao-servico__titulo`
- **IDs:** camelCase, usados só para o JavaScript. Ex.: `formLogin`, `agEspecialidade`, `btnConta`
- **Prefixos de ID por página:** `login...`, `cad...` (cadastro), `ag...` (agendamento)
- **Cores:** em variáveis no `:root` do `estilo.css` (`--cor-azul`, `--cor-azul-escuro`…)
- **Arquivo principal:** `index.html`

## Fluxo do sistema

```
Cadastro → Login → Agendamento → Confirmação → Meus Agendamentos
```

Os dados ficam salvos no **localStorage** do navegador (simulando um banco de dados):
- `csm_usuarios`: pacientes cadastrados
- `csm_usuarioLogado`: paciente que está logado
- `csm_agendamentos`: consultas marcadas

## Recursos de JavaScript (para a apresentação)

| Página | Recursos |
|---|---|
| Home | contador animado (`requestAnimationFrame`), cartões que aparecem ao rolar (`IntersectionObserver`), menu do celular, newsletter validada |
| Login | validação de e-mail (regex) e senha, mostrar/ocultar senha, conferência do usuário no localStorage, recuperar senha |
| Cadastro | validação de todos os campos, confirmação de senha, barra de força da senha, máscara de telefone, e-mail duplicado |
| Agendamento | selects em cascata, datas geradas (próximos 10 dias úteis), horários ocupados bloqueados, dados do paciente preenchidos automaticamente |
| Meus Agendamentos | leitura de parâmetro da URL (`URLSearchParams`), cartões criados com JS, filtro por paciente, cancelamento com confirmação |

## Exemplos de commit
- `Criada estrutura de pastas e estilo global`
- `Adicionado cabeçalho e rodapé padrão`
- `Adicionada seção de serviços na home`
- `Adicionado formulário de login com validação`
- `Adicionado indicador de força da senha no cadastro`
- `Adicionado bloqueio de horários já agendados`
- `Adicionado cancelamento de consulta em Meus Agendamentos`

## Como testar
Abra o `index.html` no navegador (ou use a extensão *Live Server* do VS Code).
Caminho de teste: **Conta Paciente → Cadastre-se → Entrar → Agendar → Confirmar**.
