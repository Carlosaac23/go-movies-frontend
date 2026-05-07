import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });
import { useUsers } from "@/hooks/useUsers";

function Home() {
  const { data: users } = useUsers();

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p className="mt-4 text-lg">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>

      <div>
        {users?.map((user) => (
          <div>
            <h2>{user.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
