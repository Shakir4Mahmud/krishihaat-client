import { Suspense } from "react";
import { UserOrders, UserOrdersFallback } from "@/components/dashboard/user/UserOrders";

export const metadata = {
  title: "My Orders",
};

export default function UserOrdersPage() {
  return (
    <Suspense fallback={<UserOrdersFallback />}>
      <UserOrders />
    </Suspense>
  );
}
