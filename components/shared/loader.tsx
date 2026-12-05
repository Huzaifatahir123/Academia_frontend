import { Loader } from "lucide-react";
export function LoaderComponent() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <Loader className="animate-spin" />
    </div>
  );
}