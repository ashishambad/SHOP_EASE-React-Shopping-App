import { CheckCircle } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const OrderConfirmation = ({ deliveryDetails }) => {
  return (
    <>
      <div className="container mx-auto px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="mx-auto mt-4 max-w-2xl rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-900 shadow-sm sm:mt-8 sm:p-10">
          <CheckCircle className="mx-auto mb-5 h-16 w-16 text-emerald-600 sm:mb-6 sm:h-20 sm:w-20" />
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Order Confirmed!
          </h2>
          <p className="mb-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Your transaction is complete. A confirmation email has been sent to
            your account.
          </p>

          <div className="inline-block rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-left font-mono text-sm text-emerald-800 sm:p-6">
            <p className="mb-1 text-lg font-semibold">
              {deliveryDetails?.name}
            </p>
            <p>{deliveryDetails?.address}</p>
            <p>
              {deliveryDetails?.city},{deliveryDetails?.zip}
            </p>
          </div>

          <Link
            to={"/"}
            className="mt-8 flex items-center justify-center space-x-2 rounded-lg bg-indigo-600 px-5 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-indigo-700 sm:mt-10"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </>
  );
};

export default OrderConfirmation;
