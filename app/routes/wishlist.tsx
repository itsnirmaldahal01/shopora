import Shopora from "@/components/Shopora";

export function meta() {
  return [
    { title: "Wishlist | Shopora" },
    { name: "description", content: "Thoughtful finds, delivered across Nepal." },
  ];
}

export default function WishlistRoute() {
  return <Shopora />;
}
