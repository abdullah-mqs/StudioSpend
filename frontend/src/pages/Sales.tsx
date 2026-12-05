import SalesHeader from "../components/sales/SalesHeader";
import NewSaleEntry from "../components/sales/NewSaleEntry";
import CurrentBill from "../components/sales/CurrentBill";

export default function Sales() {
  return (
    <div class="flex flex-col gap-0 h-full overflow-hidden">
      <SalesHeader />
      <div class="pt-6 flex-1 flex flex-col min-h-0 overflow-hidden">
        <NewSaleEntry />
        <CurrentBill />
      </div>
    </div>
  );
}
