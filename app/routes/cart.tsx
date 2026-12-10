import Shopora from "@/components/Shopora";

export function meta() {
  return [
    { title: "Your cart | Shopora" },
    { name: "description", content: "Thoughtful finds, delivered across Nepal." },
  ];
}

export default function CartRoute() {
  return <Shopora />;
}
