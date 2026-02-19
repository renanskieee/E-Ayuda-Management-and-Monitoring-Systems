function Group() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-white border border-[rgba(0,0,0,0.5)] border-solid h-[368px] left-0 rounded-[10px] top-0 w-[1069px]" />
      <div className="absolute bg-white border border-[rgba(0,0,0,0.5)] border-solid h-[368px] left-0 rounded-[10px] top-0 w-[1069px]" />
      <div className="absolute bg-white border border-[rgba(0,0,0,0.5)] border-solid h-[119px] left-[39px] rounded-[10px] top-[114px] w-[994px]" />
      <div className="absolute bg-[blue] h-[86px] left-[654px] rounded-[8px] top-[250px] w-[169px]" />
      <div className="absolute bg-white border border-[rgba(0,0,0,0.5)] border-solid h-[86px] left-[841px] rounded-[8px] top-[250px] w-[192px]" />
      <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold h-[41px] justify-center leading-[0] left-[703px] text-[36px] text-white top-[292.5px] translate-y-[-50%] w-[81px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">OK</p>
      </div>
      <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold h-[41px] justify-center leading-[0] left-[39px] text-[36px] text-black top-[81.5px] translate-y-[-50%] w-[467px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">{`Enter treasurer name: `}</p>
      </div>
      <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold h-[41px] justify-center leading-[0] left-[859px] text-[40px] text-black top-[292.5px] translate-y-[-50%] w-[234px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">CANCEL</p>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <Group1 />
    </div>
  );
}