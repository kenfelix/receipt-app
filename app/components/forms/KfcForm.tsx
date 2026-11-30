"use client";

import React from 'react';
import { KfcDetails, KfcItem, KfcSubItem } from '../../types/receipt';

interface KfcFormProps {
  details: KfcDetails;
  items: KfcItem[];
  setDetails: React.Dispatch<React.SetStateAction<KfcDetails>>;
  setItems: React.Dispatch<React.SetStateAction<KfcItem[]>>;
  onResetDefault: () => void;
}

export const KfcForm: React.FC<KfcFormProps> = ({
  details,
  items,
  setDetails,
  setItems,
  onResetDefault,
}) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setDetails((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleItemChange = (
    index: number,
    field: keyof KfcItem,
    value: string | number | boolean | KfcSubItem[]
  ) => {
    setItems((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return updated;
    });
  };

  const addItem = (isCombo = false) => {
    const newId = Date.now().toString();
    setItems((prev) => [
      ...prev,
      {
        id: newId,
        name: isCombo ? 'NEW COMBO MEAL' : 'NEW ITEM',
        price: isCombo ? 5000 : 500,
        qty: 1,
        discount: 0,
        isCombo,
        subItems: isCombo
          ? [{ id: `${newId}-1`, name: 'COMBO COMPONENT 1', qty: 1 }]
          : [],
      },
    ]);
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const addSubItem = (itemIndex: number) => {
    setItems((prev) => {
      const updated = [...prev];
      const target = updated[itemIndex];
      const existingSubs = target.subItems || [];
      updated[itemIndex] = {
        ...target,
        isCombo: true,
        subItems: [
          ...existingSubs,
          { id: `${Date.now()}-${existingSubs.length + 1}`, name: 'NEW SUB-ITEM', qty: 1 },
        ],
      };
      return updated;
    });
  };

  const handleSubItemChange = (
    itemIndex: number,
    subIndex: number,
    field: keyof KfcSubItem,
    value: string | number
  ) => {
    setItems((prev) => {
      const updated = [...prev];
      const target = updated[itemIndex];
      const subs = [...(target.subItems || [])];
      subs[subIndex] = {
        ...subs[subIndex],
        [field]: value,
      };
      updated[itemIndex] = {
        ...target,
        subItems: subs,
      };
      return updated;
    });
  };

  const removeSubItem = (itemIndex: number, subIndex: number) => {
    setItems((prev) => {
      const updated = [...prev];
      const target = updated[itemIndex];
      updated[itemIndex] = {
        ...target,
        subItems: (target.subItems || []).filter((_, i) => i !== subIndex),
      };
      return updated;
    });
  };

  const generateRandomKfcRefs = () => {
    const randomInv = `0020${Math.floor(100000 + Math.random() * 900000)}`;
    const randomOrd = `N0302026${Math.floor(100000 + Math.random() * 900000)}`;
    const randomToken = `${Math.floor(1 + Math.random() * 99)}`;
    const custPart1 = `818${Math.floor(1000000 + Math.random() * 9000000)}`;
    const custPart2 = `${Math.floor(10000000 + Math.random() * 90000000)}`;

    setDetails((prev) => ({
      ...prev,
      invNo: randomInv,
      ordNo: randomOrd,
      tokenNo: randomToken,
      customerRef: `${custPart1}--${custPart2}`,
      secondaryCustomerRef: `${custPart1} ${custPart2}`,
      qrCodeText: `INV:${randomInv}|ORD:${randomOrd}|STR:${prev.strNumber}`,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-rose-50 border border-rose-200 rounded-lg">
        <div className="text-xs font-semibold text-rose-900 flex items-center gap-2">
          <span>🍗 KFC Nigeria Thermal Invoice (Devyani POS)</span>
        </div>

        <button
          type="button"
          onClick={onResetDefault}
          className="text-xs font-medium text-rose-700 hover:text-rose-900 underline"
        >
          Reset to Reference KFC Receipt
        </button>
      </div>

      {/* 1. Store & Branch Info */}
      <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-xs">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span>🏪 Store & Branch Information</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <label className="block">
            <span className="text-xs font-medium text-gray-600">Brand Header</span>
            <input
              type="text"
              name="brandTitle"
              value={details.brandTitle}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Company Name</span>
            <input
              type="text"
              name="companyName"
              value={details.companyName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Branch Name</span>
            <input
              type="text"
              name="branchName"
              value={details.branchName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Address Line 1</span>
            <input
              type="text"
              name="addressLine1"
              value={details.addressLine1}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Address Line 2</span>
            <input
              type="text"
              name="addressLine2"
              value={details.addressLine2}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Phone Number</span>
            <input
              type="text"
              name="phoneNumber"
              value={details.phoneNumber}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">POS Location</span>
            <input
              type="text"
              name="posLocation"
              value={details.posLocation}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">TIN No.</span>
            <input
              type="text"
              name="tinNumber"
              value={details.tinNumber}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">STR No.</span>
            <input
              type="text"
              name="strNumber"
              value={details.strNumber}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Invoice Title</span>
            <input
              type="text"
              name="invoiceTitle"
              value={details.invoiceTitle}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>
        </div>
      </div>

      {/* 2. Transaction & Order Metadata */}
      <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <span>🧾 Invoice & Order Details</span>
          </h3>
          <button
            type="button"
            onClick={generateRandomKfcRefs}
            className="text-xs font-medium text-rose-700 hover:text-rose-900 flex items-center gap-1 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200"
          >
            <span>🔄 Randomize Numbers</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <label className="block">
            <span className="text-xs font-medium text-gray-600">Inv No</span>
            <input
              type="text"
              name="invNo"
              value={details.invNo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-xs font-medium text-gray-600">ORD No</span>
            <input
              type="text"
              name="ordNo"
              value={details.ordNo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Date & Time</span>
            <input
              type="text"
              name="dateTime"
              value={details.dateTime}
              onChange={handleChange}
              placeholder="11/22/26 12:58"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">POS No.</span>
            <input
              type="text"
              name="posNo"
              value={details.posNo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Table</span>
            <input
              type="text"
              name="table"
              value={details.table}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-xs font-medium text-gray-600">Staff</span>
            <input
              type="text"
              name="staff"
              value={details.staff}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Token No</span>
            <input
              type="text"
              name="tokenNo"
              value={details.tokenNo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-xs font-medium text-gray-600">Cust. Reference</span>
            <input
              type="text"
              name="customerRef"
              value={details.customerRef}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Order Banner</span>
            <input
              type="text"
              name="orderType"
              value={details.orderType}
              onChange={handleChange}
              placeholder="*DINE-IN*"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block md:col-span-3">
            <span className="text-xs font-medium text-gray-600">Secondary Reference Line (below Token)</span>
            <input
              type="text"
              name="secondaryCustomerRef"
              value={details.secondaryCustomerRef}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>
        </div>
      </div>

      {/* 3. Menu Items & Combo Meals */}
      <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-xs">
        <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
          <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <span>🍗 Order Items & Meals ({items.length})</span>
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addItem(true)}
              className="text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-md shadow-xs transition"
            >
              + Add Combo Meal
            </button>
            <button
              type="button"
              onClick={() => addItem(false)}
              className="text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md shadow-xs transition"
            >
              + Add Regular Item
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => {
            const lineAmount = Math.max(
              0,
              (Number(item.qty) || 0) * (Number(item.price) || 0) - (Number(item.discount) || 0)
            );

            return (
              <div
                key={item.id || index}
                className="p-3 border border-gray-200 rounded-lg bg-gray-50/70 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                  <div className="sm:col-span-5">
                    <label className="text-[11px] font-medium text-gray-600">Description</label>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                      placeholder="e.g. 5 IN 1 BOX MEAL"
                      className="mt-0.5 block w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-xs font-semibold focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-medium text-gray-600">Price (Pre-tax)</label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={item.price}
                      onChange={(e) =>
                        handleItemChange(index, 'price', parseFloat(e.target.value) || 0)
                      }
                      className="mt-0.5 block w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label className="text-[11px] font-medium text-gray-600">Qty</label>
                    <input
                      type="number"
                      step="1"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        handleItemChange(index, 'qty', parseInt(e.target.value, 10) || 1)
                      }
                      className="mt-0.5 block w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-medium text-gray-600">Disc.</label>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={item.discount}
                      onChange={(e) =>
                        handleItemChange(index, 'discount', parseFloat(e.target.value) || 0)
                      }
                      className="mt-0.5 block w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="sm:col-span-2 flex items-center justify-between gap-1">
                    <div>
                      <span className="text-[10px] text-gray-500 block">Amount</span>
                      <span className="text-xs font-bold font-mono text-gray-800">
                        {lineAmount.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-xs text-red-600 hover:text-red-800 font-semibold px-1.5 py-1 hover:bg-red-50 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Combo toggle & sub-items */}
                <div className="pt-1 border-t border-gray-200/80">
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(item.isCombo)}
                        onChange={(e) => handleItemChange(index, 'isCombo', e.target.checked)}
                        className="rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                      />
                      <span>Combo / Box Meal (hide unit price & show sub-items)</span>
                    </label>

                    {item.isCombo && (
                      <button
                        type="button"
                        onClick={() => addSubItem(index)}
                        className="text-[11px] font-semibold text-rose-700 hover:text-rose-900 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded"
                      >
                        + Add Sub-Item
                      </button>
                    )}
                  </div>

                  {item.isCombo && item.subItems && item.subItems.length > 0 && (
                    <div className="mt-2 pl-3 border-l-2 border-rose-200 space-y-1.5">
                      {item.subItems.map((sub, subIdx) => (
                        <div key={sub.id || subIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={sub.name}
                            onChange={(e) =>
                              handleSubItemChange(index, subIdx, 'name', e.target.value)
                            }
                            placeholder="Sub-item name"
                            className="flex-1 rounded border border-gray-300 bg-white px-2 py-1 text-xs focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                          />
                          <input
                            type="number"
                            min="1"
                            value={sub.qty}
                            onChange={(e) =>
                              handleSubItemChange(
                                index,
                                subIdx,
                                'qty',
                                parseInt(e.target.value, 10) || 1
                              )
                            }
                            className="w-16 rounded border border-gray-300 bg-white px-2 py-1 text-xs font-mono text-center focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                          />
                          <button
                            type="button"
                            onClick={() => removeSubItem(index, subIdx)}
                            className="text-xs text-gray-500 hover:text-red-600 px-1.5 py-0.5"
                            title="Remove sub-item"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Taxes, Payment & QR Code */}
      <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-xs">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span>💳 Taxes, Payment & QR Code</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <label className="block">
            <span className="text-xs font-medium text-gray-600">VAT Rate (%)</span>
            <input
              type="number"
              step="0.1"
              min="0"
              name="vatRate"
              value={details.vatRate}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Consumption Tax (%)</span>
            <input
              type="number"
              step="0.1"
              min="0"
              name="consTaxRate"
              value={details.consTaxRate}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-gray-600">Payment Method</span>
            <input
              type="text"
              name="paymentMethod"
              value={details.paymentMethod}
              onChange={handleChange}
              placeholder="ZENITH, POS, CASH"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm uppercase focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>

          <label className="block md:col-span-3">
            <span className="text-xs font-medium text-gray-600">
              QR Code Content (URL or Invoice Payload)
            </span>
            <input
              type="text"
              name="qrCodeText"
              value={details.qrCodeText}
              onChange={handleChange}
              placeholder="Auto-generated from invoice number & total if left empty"
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default KfcForm;
