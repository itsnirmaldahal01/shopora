import Shopora from "@/components/Shopora";

export function meta() {
  return [
    { title: "Product | Shopora" },
    { name: "description", content: "Thoughtful finds, delivered across Nepal." },
  ];
}

export default function ProductRoute() {
  return <Shopora />;
}
