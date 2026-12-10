import Shopora from "@/components/Shopora";

export function meta() {
  return [
    { title: "Your account | Shopora" },
    { name: "description", content: "Thoughtful finds, delivered across Nepal." },
  ];
}

export default function AccountRoute() {
  return <Shopora />;
}
