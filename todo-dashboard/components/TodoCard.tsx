import type { Todo } from "../app/todos/page";

export default function TodoCard({ userId, id, title, completed }: Todo) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow p-4">
            <h2 className="font-bold text-gray-900 mb-2">
                {title}
            </h2>

            <p className="text-sm text-gray-500">
                User ID: {userId}
            </p>

            <p className="text-sm text-gray-500 mb-3">
                ID: {id}
            </p>

            {completed ? (
                <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                    Completed
                </span>
            ) : (
                <span className="inline-block bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded">
                    Pending
                </span>
            )}
        </div>
    );
}
