# todo-react-avancado

**Em dia** é uma lista de tarefas desenvolvida para a atividade de React avançado da EBAC. Permite adicionar tarefas, marcar e desmarcar conclusões, remover itens e filtrar por Todas, Pendentes ou Concluídas. O progresso considera a lista inteira.

## Como executar

Com Node.js 24 e npm instalados, execute no terminal

```sh
git clone https://github.com/math-giannotti18/todo-react-avancado.git
cd todo-react-avancado
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite, geralmente http://localhost:5173. As tarefas ficam no localStorage do navegador usado. Ao adicionar uma tarefa no filtro Concluídas, o aplicativo volta para Todas para exibir o novo item.

## Tecnologias e organização

- React 19, JavaScript, Vite, Lucide React e CSS mobile first.
- `src/context/TodoContext.jsx` mantém a lista e o filtro com useState. Os componentes consomem o contexto com useContext.
- `src/hooks/useLocalStorage.js` lê os dados iniciais e usa useEffect para salvar alterações.
- `src/components` separa formulário, filtros e item da lista. O campo de texto mantém seu próprio estado.
- `src/App.jsx` reúne a lista, os estados vazios e o indicador de progresso.

## Testes e desempenho

Execute `npm test` para rodar o teste de integração com Vitest, jsdom e React Testing Library. Execute `npm run build` para gerar a versão de produção em `dist`.

O contexto usa useMemo para calcular o total de conclusões e a lista filtrada. TodoItem usa React.memo e recebe funções estáveis via useCallback. Ao alternar uma tarefa, o contexto preserva as referências das demais.

Para verificar, adicione duas tarefas em Todas, habilite mensagens de depuração no console do navegador e limpe o console. Marque uma tarefa. Apenas o item alterado deve registrar “Render TodoItem”. O teste automatizado também verifica essa contagem.
