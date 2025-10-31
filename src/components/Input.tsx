import { InputHTMLAttributes, ReactNode, useState } from "react";

interface SpinnerButtonProps {
  content: string | ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tooltip?: string;
  className?: string;
}

const SpinnerButton = ({
  content,
  onClick,
  tooltip,
  disabled,
  className,
}: SpinnerButtonProps) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleOnMouse = (open: boolean) => {
    if (disabled) {
      setShowTooltip(open);
    }
  };

  return (
    <div className="relative">
      <button
        className={` ${
          disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
        } py-[3px] px-2 text-lg  hover:bg-[#424242] ${className}`}
        onClick={disabled ? undefined : onClick}
        // disabled={disabled}
        onMouseEnter={() => handleOnMouse(true)}
        onMouseLeave={() => handleOnMouse(false)}
      >
        <span className="inline-flex items-center justify-center w-5 h-4">
          {content}
        </span>
      </button>

      {showTooltip && tooltip && (
        <div className="absolute -top-full right-1/2 translate-x-[50%] text-sm text-[#F9F9F9] bg-[#212121] rounded-lg px-2 py-1 w-max">
          {tooltip}
          <div className="absolute left-1/2 -bottom-1 translate-x-[-50%] w-2 h-2 bg-[#212121] rotate-45"></div>
        </div>
      )}
    </div>
  );
};

interface Props
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  onChange: (value: string) => void;
  value?: string;
}

const Input = ({ onChange, value, ...props }: Props) => {
  const [isFocus, setIsFocus] = useState(false);
  const [isHover, setIsHover] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;

    input = input.replace(",", ".");

    input = input.replace(/[^0-9.]/g, "");

    const parts = input.split(".");
    if (parts.length > 2) input = parts[0] + "." + parts[1];

    if (parts.length === 2 && parts[1].length > 2) {
      input = `${parts[0]}.${parts[1].slice(0, 2)}`;
    }

    onChange(+input >= 100 ? "100" : input);
  };

  const handleIncrementDecrement = (count: number) => {
    if (!value) {
      count === 1 ? onChange(String(count)) : null;
      return;
    }

    const newValue = +value < 1 && count < 0 ? 0 : +value + count;
    onChange(String(newValue));
  };

  const handleFocusInput = () => {
    setIsFocus(true);
  };
  const handleOnBlurInput = () => {
    setIsFocus(false);
  };

  const handleOnMouse = (open: boolean) => {
    setIsHover(open);
  };

  return (
    <div
      className={`${
        isHover && !isFocus ? "hover:bg-[#424242]" : ""
      } w-full transition-colors inline-flex items-center border border-neutral-800 bg-neutral-800 rounded-lg ${
        isFocus ? "!border-[#3C67FF]" : ""
      }`}
    >
      <SpinnerButton
        content="-"
        disabled={+(value ?? 0) < 1}
        onClick={() => handleIncrementDecrement(-1)}
        tooltip="Value must greater than 0"
        className={"rounded-l-lg"}
      />
      <input
        {...props}
        type="text"
        value={value}
        onFocus={handleFocusInput}
        onBlur={handleOnBlurInput}
        onChange={handleInputChange}
        onMouseEnter={() => handleOnMouse(true)}
        onMouseLeave={() => handleOnMouse(false)}
        className="bg-transparent w-full text-center text-sm outline-none"
      />
      <SpinnerButton
        content="+"
        disabled={+(value ?? 0) >= 100}
        onClick={() => handleIncrementDecrement(+1)}
        tooltip="Value must smaller than 100"
        className={"rounded-r-lg"}
      />
    </div>
  );
};

export default Input;
