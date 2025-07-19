import { Button } from "@/components/ui/button";
import { formatPrice } from "@/modules/products/utils";
import { CircleXIcon, LoaderIcon } from "lucide-react";

interface Props {
  totalPrice: number;
  onPurchase: () => void;
  isCanceled: boolean;
  disabled: boolean;
}

export function CheckoutSidebar({
  totalPrice,
  onPurchase,
  isCanceled,
  disabled,
}: Props) {
  return (
    <div className="border rounded-md bg-white flex flex-col overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b">
        <p className="text-sm font-medium">Total price</p>
        <p className="text-lg font-medium">{formatPrice(totalPrice)}</p>
      </div>

      <div className="p-4">
        <Button
          variant={"elevated"}
          disabled={disabled}
          onClick={onPurchase}
          className="w-full text-white bg-primary hover:bg-pink-400 hover:text-primary"
        >
          {disabled ? (
            <LoaderIcon className="size-4 animate-spin" />
          ) : (
            "Checkout"
          )}
        </Button>
      </div>

      {isCanceled && (
        <div className="p-4 flex items-center justify-center border-t">
          <div className="bg-red-100 border border-red-400 font-medium px-4 py-3 rounded flex items-center w-full">
            <div className="flex items-center">
              <CircleXIcon className="size-6 mr-2 fill-red-500 text-red-100" />
              <span>Checkout failed. Please try again.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
