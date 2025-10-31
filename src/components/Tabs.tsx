interface Tab {
  value: string;
  label: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  tabs: Tab[];
}

const Tabs = ({ onChange, tabs, value }: Props) => {
  return (
    <div className="inline-flex items-center  gap-0.5 p-0.5 bg-[#212121] rounded-lg overflow-hidden">
      {tabs.map((item) => (
        <button
          key={item.value}
          className={`px-3 py-1.5 w-[67px] text- text-sm font-medium rounded-md hover:cursor-pointer transition-colors ${
            value === item.value
              ? "bg-[#424242] text-[#F9F9F9]"
              : "hover:bg-[#424242] text-[#AAAAAA]"
          }`}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
