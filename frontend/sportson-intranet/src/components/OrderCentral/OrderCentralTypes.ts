export type OrderResponse = {
  orderNo: string | null;
  orderDate: string | null;
  orderStatusText: string | null;

  firstName: string | null;
  lastName: string | null;
  address: string | null;
  zipCode: string | null;
  city: string | null;

  email: string | null;
  phone: string | null;

  socialSecNo: string | null;
  socialSecNoVerifyStatus: boolean | null;
  company: string | null;

  orderType: string | null;
  invoiceDiscountText: string | null;
  waitingForCredit: boolean | null;

  totalAmount: number | null;
  totalGrossAmount: number | null;
  totalInvoiceAmount: string | null;

  manufacturerId: number | null;
  manufacturerCode: string | null;

  color: string | null;
  size: string | null;

  imageLink: string | null;
};
