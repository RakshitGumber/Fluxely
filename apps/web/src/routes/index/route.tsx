import Editor from "@/components/editor/editor";
import { useAuthStore } from "@/store/useAuthStore";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { user, logout } = useAuthStore();
  return (
    <>
      <button onClick={logout} className="mt-4 border px-4 py-2">
        Logout
      </button>
      {user}
      <Editor />
    </>
  );
}
