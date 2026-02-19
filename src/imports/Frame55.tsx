import svgPaths from "./svg-qnw3l99oyy";
import imgEAyudaLogo2 from "figma:asset/5987c27ae3de3d633f255947c8a95e527c755fee.png";

function Input() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[50px] left-[1014px] rounded-[8px] top-[485px] w-[708px]" data-name="input">
      <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[50px] justify-center leading-[0] left-[15px] text-[#adaebc] text-[16px] top-[24px] translate-y-[-50%] w-[374px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">e.g., MSWDO.Juan.DelaCruz</p>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[50px] left-[1014px] rounded-[8px] top-[604px] w-[708px]" data-name="input">
      <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[50px] justify-center leading-[0] left-[15px] text-[#adaebc] text-[16px] top-[24px] translate-y-[-50%] w-[374px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[24px]">Enter your confidential password</p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="absolute bg-[#1e3c72] border-0 border-[#e5e7eb] border-solid h-[60px] left-[1014px] rounded-[8px] top-[864px] w-[706px]" data-name>
      <p className="absolute font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[28px] leading-[normal] left-[353px] text-[18px] text-center text-white top-[16px] translate-x-[-50%] w-[358px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Proceed to Dashboard
      </p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-[660px] size-[34px] top-[13px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p35a866f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-[657px] size-[34px] top-[7px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p35a866f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Input2() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[50px] left-0 rounded-[8px] top-0 w-[708px]" data-name="input">
      <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[50px] justify-center leading-[0] left-[15px] text-[16px] text-black top-[24px] translate-y-[-50%] w-[692px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Select your office access</p>
      </div>
      <Frame1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute h-[50px] left-[-1px] top-[-1px] w-[708px]">
      <Input2 />
    </div>
  );
}

function Component1() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[50px] left-[1014px] rounded-[8px] top-[732px] w-[706px]" data-name>
      <Frame />
      <Frame3 />
    </div>
  );
}

function Input3() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid font-['Open_Sans:Regular',sans-serif] font-normal h-[125px] leading-[0] left-0 rounded-[8px] text-[16px] text-black top-0 w-[708px]" data-name="input">
      <div className="absolute flex flex-col h-[37px] justify-center left-[15px] top-[17.5px] translate-y-[-50%] w-[759px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">{`Barangay Staff ( Registration & Validation )`}</p>
      </div>
      <div className="absolute flex flex-col h-[50px] justify-center left-[15px] top-[63px] translate-y-[-50%] w-[692px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">{`LGU-MSWDO  Staff (Management & Approval)`}</p>
      </div>
      <div className="absolute flex flex-col h-[50px] justify-center left-[15px] top-[99px] translate-y-[-50%] w-[692px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">{`MSWDO (Disbursement & Monitoring)`}</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[202px] left-[1012px] top-[782px] w-[708px]">
      <Input3 />
    </div>
  );
}

function Slide() {
  return (
    <div className="absolute bg-white h-[1080px] left-0 overflow-clip top-0 w-[1920px]" data-name="Slide 16:9 - 1">
      <div className="absolute bg-[#1e3c72] h-[1091px] left-0 top-0 w-[924px]" />
      <div className="absolute h-[327px] left-[291px] pointer-events-none rounded-[194px] top-[471px] w-[343px]" data-name="e-ayuda logo 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[194px] size-full" src={imgEAyudaLogo2} />
        <div aria-hidden="true" className="absolute border border-black border-solid inset-0 rounded-[194px]" />
      </div>
      <div className="absolute h-[327px] left-[291px] pointer-events-none rounded-[194px] top-[471px] w-[343px]" data-name="e-ayuda logo 3">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[194px] size-full" src={imgEAyudaLogo2} />
        <div aria-hidden="true" className="absolute border border-black border-solid inset-0 rounded-[194px]" />
      </div>
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[65px] leading-[65px] left-[482px] not-italic text-[15px] text-center text-white top-[1002px] translate-x-[-50%] w-[778px]">{`Access is restricted to authorized  Barangay, MSWDO, and Provincial staff members only.`}</p>
      <div className="absolute flex flex-col font-['Poppins:Regular',sans-serif] h-[108px] justify-center leading-[65px] left-[436px] not-italic text-[24px] text-center text-white top-[373px] translate-x-[-50%] translate-y-[-50%] w-[782px]">
        <p className="mb-0">{`         San Pascual LGU | Ensuring Fair, Transaparent, and `}</p>
        <p>{`               Efficient Social Assistance Disbursement.`}</p>
      </div>
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[22px] top-[351px] w-[539px]">Please log in using your official credentials.</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[22px] top-[351px] w-[539px]">Please log in using your official credentials.</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[20px] top-[429px] w-[539px]">Username / Employee ID</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[20px] top-[429px] w-[539px]">Username / Employee ID</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[20px] top-[548px] w-[539px]">Password</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[20px] top-[548px] w-[539px]">Password</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[20px] top-[667px] w-[539px]">Your Office Level</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[65px] leading-[65px] left-[1014px] not-italic text-[#374151] text-[20px] top-[667px] w-[539px]">Your Office Level</p>
      <div className="absolute font-['Poppins:Bold',sans-serif] leading-[0] left-[195px] not-italic text-[0px] text-nowrap text-white top-[111px]">
        <p className="leading-[65px] mb-0 text-[48px]">{`E-Ayuda Management `}</p>
        <p className="leading-[65px] text-[48px]">
          <span>{`                  System`}</span>
          <span className="tracking-[2.4px]"> </span>
        </p>
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[65px] left-[1014px] not-italic text-[#1e3c72] text-[35px] text-nowrap top-[286px]">Secure System Access</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[65px] left-[1014px] not-italic text-[#1e3c72] text-[35px] text-nowrap top-[286px]">Secure System Access</p>
      {[...Array(2).keys()].map((_, i) => (
        <Input key={i} />
      ))}
      {[...Array(2).keys()].map((_, i) => (
        <Input1 key={i} />
      ))}
      <Component />
      <Component1 />
      <Frame4 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-0 top-0">
      <Slide />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute h-[732px] left-0 top-0 w-[1920px]">
      <Group />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-0 top-0">
      <Frame2 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group1 />
    </div>
  );
}

export default function Frame5() {
  return (
    <div className="relative size-full">
      <Group2 />
    </div>
  );
}