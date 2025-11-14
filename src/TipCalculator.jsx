import { useState } from "react";
import BillInput from "./BillInput";
import SelectPercentage from "./SelectPercentage";
import Output from "./Output";
import Reset from "./Reset";

const TipCalculator = () => {
  const [bill, setBill] = useState("");
  const [percentageYou, setPercentageYou] = useState(0);
  const [percentageFrind, setPercentageFrind] = useState(0);
  const tip =
    (bill * (Number(percentageYou) + Number(percentageFrind))) / 2 / 100;

  function handelReset() {
    setBill("");
    setPercentageYou(0);
    setPercentageFrind(0);
  }

  return (
    <div>
      <BillInput bill={bill} setBill={setBill} />
      <SelectPercentage
        percentage={percentageYou}
        setPercentage={setPercentageYou}
      >
        <h4>How did you like the service?</h4>
      </SelectPercentage>
      <SelectPercentage
        percentage={percentageFrind}
        setPercentage={setPercentageFrind}
      >
        <h4>How did your friend like the service?</h4>
      </SelectPercentage>

      {bill > 0 && <Output tip={tip} bill={+bill} />}
      {bill > 0 && <Reset handelReset={handelReset} />}
    </div>
  );
};

export default TipCalculator;
