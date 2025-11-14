const BillInput = ({ bill, setBill }) => {
  return (
    <div>
      <h4>How much was the bill?</h4>
      <input
        type="number"
        placeholder="Enter bill amount"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />
    </div>
  );
};

export default BillInput;
