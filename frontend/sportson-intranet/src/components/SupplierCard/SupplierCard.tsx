import "./SupplierCard.css";

type Supplier = {
  _id: string;
  imageUrl?: string;
  supplierName: string;
};

type SupplierProps = {
  supplier: Supplier;
};

const SupplierCard = ({ supplier }: SupplierProps) => {
  return (
    <div className="supplier-card-holder">
      <img
        className="supplier-logo"
        src={supplier.imageUrl}
        alt="Supplier logo"
      />
      <p>{supplier.supplierName}</p>
    </div>
  );
};

export default SupplierCard;
