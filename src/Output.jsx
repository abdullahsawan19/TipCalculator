const Output = ({ tip, bill }) => {
  return (
    <div>
      {bill &&
        `
      You Pay: ${bill + tip} (${bill} + ${tip} tip)
    `}
    </div>
  );
};

export default Output;
