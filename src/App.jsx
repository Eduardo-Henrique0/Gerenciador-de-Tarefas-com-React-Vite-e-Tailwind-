import { useState, useEffect } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const [tarefas, setTarefas] = useState(() => {
    const salvas = localStorage.getItem("tarefas");
    return salvas ? JSON.parse(salvas) : [];
  });

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  function handleAdd() {
    if (title.trim() === "") {
      setError("Preencha o título.");
      return;
    }
    if (description.trim() === "") {
      setError("Preencha a descrição.");
      return;
    }

    const nova = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    setTarefas([...tarefas, nova]);
    setError("");
    setTitle("");
    setDescription("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleAdd();
  }

  function handleComplete(id) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, completed: !tarefa.completed }
          : tarefa
      )
    );
  }

  function handleDelete(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-500 px-4 py-8">
      <h1 className="mb-6 text-center text-3xl font-bold text-white">
        Gerenciador de Tarefas
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mx-auto mb-6 flex w-full max-w-lg flex-col gap-3 rounded-lg bg-slate-200 p-6"
      >
        <input
          className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-slate-500"
          placeholder="Título da tarefa"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full rounded p-2 outline-none focus:ring-2 focus:ring-slate-500"
          placeholder="Descrição da tarefa"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          className="w-full rounded bg-slate-500 py-2 font-medium text-white hover:bg-slate-600"
        >
          Adicionar
        </button>
      </form>

      <div className="mx-auto flex w-full max-w-lg flex-col gap-3 rounded-lg bg-slate-200 p-6">
        {tarefas.length === 0 && (
          <p className="text-center text-slate-600">Nenhuma tarefa ainda.</p>
        )}

        {tarefas.map((tarefa) => {
          return (
            <div key={tarefa.id} className="flex items-center gap-2">
              <div className="min-w-0 flex-1 rounded bg-slate-400 p-2 text-white">
                <h3
                  className={`font-semibold ${tarefa.completed ? "line-through opacity-70" : ""
                    }`}
                >
                  {tarefa.title}
                </h3>
                <p className="break-words text-sm">{tarefa.description}</p>
              </div>
              <button
                onClick={() => handleComplete(tarefa.id)}
                className="w-28 shrink-0 rounded bg-slate-400 px-3 py-2 text-white hover:bg-slate-500"
              >
                {tarefa.completed ? "Concluída" : "Concluir"}
              </button>
              <button
                onClick={() => handleDelete(tarefa.id)}
                className="w-20 shrink-0 rounded bg-slate-400 px-3 py-2 text-white hover:bg-red-500"
              >
                Excluir
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;