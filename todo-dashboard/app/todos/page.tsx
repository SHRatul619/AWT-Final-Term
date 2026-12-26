import axios from "axios";
import TodoCard from "../../components/TodoCard";

export type Todo = {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

export const instant = false;

export default async function TodosPage() {
    let todos: Todo[] = [];
    let errorMessage: string = "";

    try {
        const response = await axios.get<Todo[]>("https://jsonplaceholder.typicode.com/todos");
        todos = response.data;
    } catch (err) {
        console.log(err);
        errorMessage = "Failed to load todos. Please try again later.";
    }

    const totalTodos: number = todos.length;
    const completedTodos: number = todos.filter((t) => t.completed).length;
    const pendingTodos: number = totalTodos - completedTodos;

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">
                Todo Dashboard
            </h1>

            {errorMessage !== "" ? (
                <p className="text-center text-red-600 font-semibold">
                    {errorMessage}
                </p>
            ) : (
                <>
                    <div className="flex flex-wrap justify-center gap-4 mb-6">
                        <div className="bg-white border border-gray-200 rounded-lg shadow px-4 py-2">
                            Total: {totalTodos}
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg shadow px-4 py-2 text-green-700">
                            Completed: {completedTodos}
                        </div>
                        <div className="bg-white border border-gray-200 rounded-lg shadow px-4 py-2 text-red-700">
                            Pending: {pendingTodos}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {todos.map((t) => (
                            <TodoCard
                                key={t.id}
                                userId={t.userId}
                                id={t.id}
                                title={t.title}
                                completed={t.completed}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
