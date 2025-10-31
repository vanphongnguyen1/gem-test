import { useCallback, useState } from "react";
import Tabs from "./components/Tabs";
import Input from "./components/Input";

const tabs = [
  { value: "%", label: "%" },
  { value: "px", label: "px" },
];

const App = () => {
  const [unit, setUnit] = useState("%");
  const [valueInput, setValueInput] = useState("");

  const onChangeUnit = useCallback((value: string) => {
    setUnit(value);
  }, []);

  const onChangeValueInput = useCallback((value: string) => {
    setValueInput(value);
  }, []);

  return (
    <div className="w-screen h-screen bg-[#303030] flex items-center justify-center text-neutral-100">
      <div className="w-[280px] p-4 rounded-lg bg-neutral-950">
        <div className="inline-flex  flex-col gap-4">
          <div className="flex items-center gap-2">
            <p className="w-[100px] text-sm text-[#AAAAAA]">Unit</p>
            <Tabs value={unit} tabs={tabs} onChange={onChangeUnit} />
          </div>

          <div className="flex items-center gap-2">
            <p className="w-[100px] text-sm text-[#AAAAAA]">Value</p>

            <div className="w-[140px]">
              <Input onChange={onChangeValueInput} value={valueInput} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
