"use client";

import React from 'react';
import { KfcDetails, KfcItem } from '../../types/receipt';
import QRCode from '../QRCode';

interface KfcReceiptProps {
  details: KfcDetails;
  items: KfcItem[];
  receiptRef?: React.RefObject<HTMLDivElement | null>;
}

const ThermalDivider = () => (
  <div
    className="overflow-hidden whitespace-nowrap text-[10px] leading-none tracking-[-0.06em] text-gray-800 my-1.5 select-none"
    aria-hidden="true"
  >
    ----------------------------------------------------------------
  </div>
);

export const KfcReceipt: React.FC<KfcReceiptProps> = ({
  details,
  items,
  receiptRef,
}) => {
  const formatNum = (val: number, decimals = 2) => {
    return val.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  };

  // Compute item totals & taxes
  const subtotal = items.reduce((acc, item) => {
    const qty = Number(item.qty) || 0;
    const price = Number(item.price) || 0;
    const discount = Number(item.discount) || 0;
    return acc + Math.max(0, qty * price - discount);
  }, 0);

  const vatRate = Number(details.vatRate) || 0;
  const consTaxRate = Number(details.consTaxRate) || 0;

  const vatAmount = Math.round(subtotal * vatRate) / 100;
  const consTaxAmount = Math.round(subtotal * consTaxRate) / 100;
  const rawTotal = +(subtotal + vatAmount + consTaxAmount).toFixed(2);
  const billAmount = Math.round(rawTotal);
  const rounded = +(billAmount - rawTotal).toFixed(2);

  const qrPayload =
    details.qrCodeText.trim() ||
    `INV:${details.invNo}|ORD:${details.ordNo}|STR:${details.strNumber}|AMT:${billAmount.toFixed(2)}`;

  return (
    <div
      ref={receiptRef}
      className="w-[330px] sm:w-[350px] bg-white text-black px-4 py-5 select-none font-mono text-[10.5px] leading-[1.32] tracking-[-0.02em] border border-gray-300 shadow-xl"
      style={{
        fontFamily: '"Courier New", Courier, "Lucida Console", Monaco, monospace',
        backgroundColor: '#ffffff',
        color: '#111111',
      }}
    >
      {/* 1. STORE HEADER */}
      <div className="text-center space-y-0.5">
        {details.brandTitle && (
          <p
            className="text-[13px] font-semibold tracking-tight leading-tight pb-0.5"
            style={{ transform: 'scaleY(1.2)', display: 'inline-block' }}
          >
            {details.brandTitle}
          </p>
        )}
        <p className="font-semibold text-[10.5px]">{details.companyName}</p>
        <p className="text-[10.5px]">{details.branchName}</p>
        <p className="text-[10.5px]">{details.addressLine1}</p>
        <p className="text-[10.5px]">{details.addressLine2}</p>
        <p className="text-[10.5px]">Ph. No.-{details.phoneNumber}</p>
        <p className="text-[10.5px]">POS: {details.posLocation}</p>
        <p className="text-[10.5px]">TIN No.: {details.tinNumber}</p>
        <p className="text-[10.5px]">STR No.: {details.strNumber}</p>
      </div>

      <ThermalDivider />

      {/* 2. INVOICE TITLE */}
      <div className="text-center py-0.5">
        <p className="font-semibold text-[11px] tracking-[0.05em] uppercase">
          {details.invoiceTitle || 'INVOICE'}
        </p>
      </div>

      <ThermalDivider />

      {/* 3. TRANSACTION & ORDER METADATA */}
      <div className="text-[10px] leading-[1.35] space-y-0.5">
        <div className="flex justify-between gap-1">
          <span className="truncate">
            Inv No <span className="font-semibold">{details.invNo}</span>
          </span>
          <span className="text-right whitespace-nowrap">
            ORD No <span className="font-semibold">{details.ordNo}</span>
          </span>
        </div>

        <div className="flex justify-between gap-1">
          <span className="truncate">
            Date:  <span>{details.dateTime}</span>
          </span>
          <span className="text-right whitespace-nowrap">
            POS No.   <span>{details.posNo}</span>
          </span>
        </div>

        <div className="flex justify-between gap-1">
          <span className="truncate">
            Staff: <span className="font-semibold">{details.staff}</span>
          </span>
          <span className="text-right whitespace-nowrap">
            Table <span className="ml-3">{details.table}</span>
          </span>
        </div>

        {details.customerRef && (
          <div>
            <span>Cust.   </span>
            <span className="font-semibold">{details.customerRef}</span>
          </div>
        )}

        {details.tokenNo && (
          <div className="text-center pt-1.5 pb-0.5">
            <span
              className="text-[13px] tracking-tight inline-block"
              style={{ transform: 'scaleX(0.85) scaleY(1.35)' }}
            >
              Token No:- {details.tokenNo}
            </span>
          </div>
        )}
      </div>

      <ThermalDivider />

      {/* 4. SECONDARY CUSTOMER REF LINE */}
      {details.secondaryCustomerRef && (
        <>
          <div className="text-[10.5px] py-0.5">
            {details.secondaryCustomerRef}
          </div>
          <ThermalDivider />
        </>
      )}

      {/* 5. ORDER TYPE BANNER */}
      {details.orderType && (
        <>
          <div className="text-center py-1.5">
            <span
              className="text-[18px] font-semibold tracking-wider inline-block uppercase"
              style={{ transform: 'scaleX(0.9) scaleY(1.2)' }}
            >
              {details.orderType}
            </span>
          </div>
          <ThermalDivider />
        </>
      )}

      {/* 6. ITEMS TABLE HEADER */}
      <div className="flex items-center text-[10.5px] font-semibold pb-0.5">
        <span className="w-[38%]">Description</span>
        <span className="w-[18%] text-right">Price</span>
        <span className="w-[10%] text-right">Qty</span>
        <span className="w-[13%] text-right">Disc.</span>
        <span className="w-[21%] text-right">Amount</span>
      </div>

      <ThermalDivider />

      {/* 7. ITEMS LIST */}
      <div className="space-y-1 py-0.5 text-[10.5px]">
        {items.map((item, idx) => {
          const qty = Number(item.qty) || 0;
          const price = Number(item.price) || 0;
          const discount = Number(item.discount) || 0;
          const amount = Math.max(0, qty * price - discount);

          return (
            <div key={item.id || idx} className="space-y-0.5">
              {/* Item Title Line */}
              <div className="font-semibold tracking-tight">{item.name}</div>

              {/* Price / Qty / Disc / Amount Line */}
              <div className="flex items-center text-[10.5px]">
                <span className="w-[38%]" />
                <span className="w-[18%] text-right">
                  {item.isCombo ? '' : formatNum(price)}
                </span>
                <span className="w-[10%] text-right">{qty}</span>
                <span className="w-[13%] text-right">
                  {item.isCombo ? '' : formatNum(discount)}
                </span>
                <span className="w-[21%] text-right">{formatNum(amount)}</span>
              </div>

              {/* Combo Sub-Items */}
              {item.isCombo && item.subItems && item.subItems.length > 0 && (
                <div className="space-y-0.5 pt-0.5">
                  {item.subItems.map((sub, subIdx) => (
                    <div
                      key={sub.id || subIdx}
                      className="flex items-center text-[10px] leading-[1.25]"
                    >
                      <span className="w-[56%] pl-3 truncate">{sub.name}</span>
                      <span className="w-[10%] text-right">{sub.qty}</span>
                      <span className="w-[34%]" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 8. TAX & BILL SUMMARY */}
      <div className="mt-2.5 space-y-0.5 text-[10.5px]">
        <div className="flex justify-between font-semibold">
          <span>Total Amount (Before Tax)</span>
          <span>{formatNum(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Vat @ {vatRate}%</span>
          <span>{formatNum(vatAmount)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax Cons. @ {consTaxRate}%</span>
          <span>{formatNum(consTaxAmount)}</span>
        </div>
        <div className="flex justify-between">
          <span>Total</span>
          <span>{formatNum(rawTotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Rounded</span>
          <span>{formatNum(rounded)}</span>
        </div>
        <div className="flex justify-between font-semibold">
          <span>Bill Amount</span>
          <span>{formatNum(billAmount)}</span>
        </div>
      </div>

      <ThermalDivider />

      {/* 9. PAYMENTS SECTION */}
      <div className="py-0.5 space-y-0.5 text-[10.5px]">
        <div>Payments:</div>
        <div className="flex justify-between font-semibold">
          <span className="uppercase">{details.paymentMethod}</span>
          <span>{formatNum(billAmount)}</span>
        </div>
      </div>

      <ThermalDivider />
      <div className="h-2" />
      <ThermalDivider />

      {/* 10. QR CODE FOOTER */}
      <div className="pt-2 pb-1 flex justify-center">
        <QRCode value={qrPayload} size={136} />
      </div>
    </div>
  );
};

export default KfcReceipt;
