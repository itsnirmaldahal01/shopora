import Shopora from "@/components/Shopora";

export function meta() {
  return [
    { title: "Shop | Shopora" },
    { name: "description", content: "Thoughtful finds, delivered across Nepal." },
  ];
}

export default function ShopRoute() {
  return <Shopora />;
}
