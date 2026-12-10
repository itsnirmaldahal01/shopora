import Shopora from "@/components/Shopora";

export function meta() {
  return [
    { title: "Shopora | Good finds for everyday life" },
    { name: "description", content: "Thoughtful finds, delivered across Nepal." },
  ];
}

export default function HomeRoute() {
  return <Shopora />;
}
