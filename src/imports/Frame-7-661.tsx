import svgPaths from "./svg-db1i3hc65p";
import imgCheck1 from "figma:asset/2b5a6ebcec5d468f10fc2763d7215a75198580d5.png";
import img56649452617665650706857908900391113392313279NFotor202510142358531 from "figma:asset/fc9d1eb234abc48a2a6470edbfc1d7adb0e42d1f.png";
import imgEAyudaLogo2 from "figma:asset/5987c27ae3de3d633f255947c8a95e527c755fee.png";

function Frame() {
  return (
    <div className="h-[16px] relative shrink-0 w-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
        <g id="Frame">
          <g clipPath="url(#clip0_7_523)">
            <path d={svgPaths.p2a5f7c00} fill="var(--fill-0, #4B5563)" id="Vector" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_7_523">
            <path d="M0 0H18V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-center justify-center left-0 top-[3px] w-[18px]" data-name="svg">
      <Frame />
    </div>
  );
}

function I() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[18px]" data-name="i">
      <Svg />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-0 w-[223px]" data-name="button">
      <I />
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[24px] leading-[24px] left-[46px] not-italic text-[16px] text-black top-[12px] w-[91px]">Dashboard</p>
    </div>
  );
}

function Li() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 top-0 w-[223px]" data-name="li">
      <Button />
    </div>
  );
}

function Application() {
  return (
    <div className="absolute left-[8px] size-[28px] top-[12px]" data-name="application">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="application">
          <path d={svgPaths.pddfbf00} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p38e84500} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-0 w-[223px]" data-name="button">
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[24px] leading-[24px] left-[40px] not-italic text-[#374151] text-[16px] top-[12px] w-[102px]">Applications</p>
      <Application />
    </div>
  );
}

function Li1() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-[5px] top-[-5px] w-[223px]" data-name="li">
      <Button1 />
    </div>
  );
}

function Li2() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 top-[56px] w-[223px]" data-name="li">
      <Li1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
        <g id="Frame">
          <g clipPath="url(#clip0_4_210)">
            <path d={svgPaths.p1b4569c0} fill="var(--fill-0, #4B5563)" id="Vector" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_4_210">
            <path d="M0 0H20V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg1() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-center justify-center left-0 top-[3px] w-[20px]" data-name="svg">
      <Frame1 />
    </div>
  );
}

function I1() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[20px]" data-name="i">
      <Svg1 />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-0 w-[223px]" data-name="button">
      <I1 />
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[24px] leading-[24px] left-[48px] not-italic text-[#374151] text-[16px] top-[12px] w-[104px]">Beneficiaries</p>
    </div>
  );
}

function Li3() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 top-[168px] w-[223px]" data-name="li">
      <Button2 />
    </div>
  );
}

function Svg2() {
  return <div className="absolute h-[16px] left-0 top-[3px] w-[20px]" data-name="svg" />;
}

function I2() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[20px]" data-name="i">
      <Svg2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[rgba(0,0,0,0)] h-[16px] relative shrink-0 w-[18px]" data-name="Frame">
      <div aria-hidden="true" className="absolute border-0 border-[#e5e7eb] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Svg3() {
  return (
    <div className="absolute content-stretch flex h-[16px] items-center justify-center left-0 top-[3px] w-[18px]" data-name="svg">
      <Frame2 />
    </div>
  );
}

function I3() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[18px]" data-name="i">
      <Svg3 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute left-[13px] size-[16px] top-[15px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <g clipPath="url(#clip0_7_675)">
            <path d={svgPaths.p1dd1d300} fill="var(--fill-0, white)" id="Vector" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_7_675">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Div() {
  return (
    <div className="absolute bg-[#1e3c72] border-0 border-[#e5e7eb] border-solid h-[47px] left-[14px] rounded-[8px] top-px w-[195px]" data-name="div">
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[33px] leading-[24px] left-[41px] not-italic text-[16px] text-white top-[10px] w-[163px]">Initial Validation</p>
      <Frame3 />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-[-3px] rounded-[8px] top-[-5px] w-[223px]" data-name="button">
      <I3 />
      <Div />
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-0 w-[223px]" data-name="button">
      <I2 />
      <Button3 />
    </div>
  );
}

function Li4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 top-0 w-[223px]" data-name="li">
      <Button4 />
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-[-3px] rounded-[8px] top-[120px] w-[223px]" data-name="button">
      <Li4 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d="M16 16H0V0H16V16Z" stroke="var(--stroke-0, #E5E7EB)" />
          <path d={svgPaths.p147cb180} fill="var(--fill-0, #4B5563)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg4() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 size-[16px] top-[3px]" data-name="svg">
      <Frame4 />
    </div>
  );
}

function I4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[16px]" data-name="i">
      <Svg4 />
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-0 w-[223px]" data-name="button">
      <I4 />
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[24px] leading-[24px] left-[44px] not-italic text-[#374151] text-[16px] top-[12px] w-[62px]">Reports</p>
    </div>
  );
}

function Li5() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 top-[224px] w-[223px]" data-name="li">
      <Button6 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <g clipPath="url(#clip0_4_183)">
            <path d={svgPaths.p21a72d80} fill="var(--fill-0, #4B5563)" id="Vector" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_4_183">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg5() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 size-[16px] top-[3px]" data-name="svg">
      <Frame5 />
    </div>
  );
}

function I5() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[16px]" data-name="i">
      <Svg5 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-0 w-[223px]" data-name="button">
      <I5 />
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[24px] leading-[24px] left-[44px] not-italic text-[#374151] text-[16px] top-[12px] w-[66px]">Settings</p>
    </div>
  );
}

function Li6() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 top-[280px] w-[223px]" data-name="li">
      <Button7 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d="M16 16H0V0H16V16Z" stroke="var(--stroke-0, #E5E7EB)" />
          <path d={svgPaths.p1cf3a900} fill="var(--fill-0, #DC2626)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg6() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 size-[16px] top-[3px]" data-name="svg">
      <Frame6 />
    </div>
  );
}

function I6() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[24px] left-[16px] top-[12px] w-[16px]" data-name="i">
      <Svg6 />
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-0 rounded-[8px] top-[16px] w-[223px]" data-name="button">
      <I6 />
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[24px] leading-[24px] left-[44px] not-italic text-[#dc2626] text-[16px] top-[12px] w-[55px]">Logout</p>
    </div>
  );
}

function Li7() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-[#e5e7eb] border-[1px_0px_0px] border-solid h-[65px] left-0 top-[336px] w-[223px]" data-name="li">
      <Button8 />
    </div>
  );
}

function Ul() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[401px] left-[16px] top-[16px] w-[223px]" data-name="ul">
      <Li />
      <Li2 />
      <Li3 />
      <Button5 />
      <Li5 />
      <Li6 />
      <Li7 />
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[433px] left-0 top-0 w-[255px]" data-name="nav">
      <Ul />
    </div>
  );
}

function Aside() {
  return (
    <div className="absolute bg-white border-[#e5e7eb] border-[0px_1px_0px_0px] border-solid h-[1360px] left-0 shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_10px_15px_0px_rgba(0,0,0,0.1)] top-[80px] w-[256px]" data-name="aside">
      <Nav />
    </div>
  );
}

function Textarea() {
  return (
    <div className="absolute bg-[#ceecff] border border-[#d1d5db] border-solid h-[75px] left-[33px] overflow-clip rounded-[8px] top-[17px] w-[1055px]" data-name="textarea">
      <div className="absolute font-['Poppins:Regular',sans-serif] h-[69px] leading-[normal] left-[14px] not-italic text-[#111827] text-[14px] top-[5px] w-[359px]">
        <p className="mb-0">
          <span className="font-['Poppins:Bold',sans-serif] not-italic">Applicant</span>
          <span>{` : Maria Santos`}</span>
        </p>
        <p className="mb-0">
          <span className="font-['Poppins:Bold',sans-serif] not-italic">Program</span>
          <span>{` : Farmer Assistance`}</span>
        </p>
        <p className="font-['Poppins:Bold',sans-serif]">{`Pending Status : `}</p>
      </div>
      <div className="absolute h-[21px] left-[135px] top-[47px] w-[132px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 132 21">
          <path d={svgPaths.p1c4a480} fill="var(--fill-0, #FFEDD5)" id="Rectangle 19" />
        </svg>
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[139px] not-italic text-[#9a3412] text-[11px] top-[49px] w-[158px]">Pending Initial Review</p>
    </div>
  );
}

function Frame7() {
  return <div className="absolute left-[747px] size-[34px] top-[7px]" data-name="Frame" />;
}

function Select() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[42px] left-[9px] rounded-[8px] top-[64px] w-[1021px]" data-name="select">
      <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[50px] justify-center leading-[0] left-[11px] overflow-ellipsis overflow-hidden text-[13px] text-black text-nowrap top-[18px] translate-y-[-50%] w-[379px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] overflow-ellipsis overflow-hidden">Documents are Complete and Clear</p>
      </div>
      <Frame7 />
      <div className="absolute inset-[calc(40.48%-1px)_calc(1.57%-1px)_calc(40.48%-1px)_calc(96.77%-1px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 8">
          <path clipRule="evenodd" d={svgPaths.p1041c272} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Textarea1() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[119px] left-[33px] overflow-clip rounded-[8px] top-[141px] w-[1055px]" data-name="textarea">
      <p className="[text-underline-position:from-font] absolute decoration-solid font-['Poppins:Regular',sans-serif] leading-[normal] left-[14px] not-italic text-[#111827] text-[14px] top-[11px] underline w-[359px]">{`View Farmer’s ID  |  View Proof of Residency`}</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[14px] not-italic text-[#111827] text-[14px] top-[43px] w-[359px]">{`Document Review Status : `}</p>
      <Select />
    </div>
  );
}

function Textarea2() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[64px] left-[33px] overflow-clip rounded-[8px] top-[303px] w-[1055px]" data-name="textarea">
      <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[56px] justify-center leading-[0] left-[62px] overflow-ellipsis overflow-hidden text-[13px] text-black text-nowrap top-[31px] translate-y-[-50%] w-[379px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] overflow-ellipsis overflow-hidden">{` No potential duplicates found in the centralized database.`}</p>
      </div>
      <div className="absolute left-[18px] size-[34px] top-[14px]" data-name="check 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCheck1} />
      </div>
    </div>
  );
}

function Textarea3() {
  return (
    <div className="absolute bg-white border border-[#d1d5db] border-solid h-[83px] left-[33px] overflow-clip rounded-[8px] top-[404px] w-[1055px]" data-name="textarea">
      <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[56px] justify-center leading-[0] left-[28px] overflow-ellipsis overflow-hidden text-[13px] text-black text-nowrap top-[36px] translate-y-[-50%] w-[379px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] overflow-ellipsis overflow-hidden">Enter any relevant remarks or findings for audit trail......</p>
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div className="absolute bg-white border border-[#e5e7eb] border-solid h-[571px] left-[279px] rounded-[12px] top-[133px] w-[1136px]" data-name="div">
      <Textarea />
      <Textarea1 />
      <Textarea2 />
      <Textarea3 />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[33px] not-italic text-[#111827] text-[14px] top-[112px] w-[359px]">DOCUMENT VERIFICATION</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[33px] not-italic text-[#111827] text-[14px] top-[274px] w-[359px]">SYSTEM DUPLICATE CHECK</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[33px] not-italic text-[#111827] text-[14px] top-[375px] w-[359px]">{`VALIDATION NOTES: `}</p>
      <div className="absolute h-[44px] left-[645px] top-[502px] w-[176px]">
        <div className="absolute inset-[0_-2.27%_-18.18%_-2.27%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184 52">
            <g filter="url(#filter0_d_7_671)" id="Rectangle 19">
              <path d={svgPaths.p3c6d4f00} fill="var(--fill-0, #FF0000)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="52" id="filter0_d_7_671" width="184" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_671" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_7_671" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[44px] left-[434px] top-[502px] w-[176px]">
        <div className="absolute inset-[0_-2.27%_-18.18%_-2.27%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 184 52">
            <g filter="url(#filter0_d_7_678)" id="Rectangle 20">
              <path d={svgPaths.p3c6d4f00} fill="var(--fill-0, #808080)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="52" id="filter0_d_7_678" width="184" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_678" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_7_678" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[44px] left-[157px] top-[502px] w-[249px]">
        <div className="absolute inset-[0_-1.61%_-18.18%_-1.61%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 257 52">
            <g filter="url(#filter0_d_7_669)" id="Rectangle 21">
              <path d={svgPaths.p120f4b80} fill="var(--fill-0, #1E3C72)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="52" id="filter0_d_7_669" width="257" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_669" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_7_669" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[167px] not-italic text-[14px] text-white top-[513px] w-[359px]">{`Validate & Forward to Approval`}</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[451px] not-italic text-[14px] text-white top-[513px] w-[159px]">Return for Correction</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[669px] not-italic text-[14px] text-white top-[513px] w-[159px]">Reject Application</p>
    </div>
  );
}

function Div2() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[714px] left-0 top-0 w-[1440px]" data-name="div">
      <Aside />
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[33px] leading-[32px] left-[279px] not-italic text-[#1f2937] text-[24px] top-[93px] w-[740px]">{`Initial Application  Validation Center (EA-24-00124)`}</p>
      <Div1 />
      <div className="absolute h-[26px] left-[1243px] top-[99px] w-[167px]">
        <div className="absolute inset-[0_-2.4%_-30.77%_-2.4%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 34">
            <g filter="url(#filter0_d_7_667)" id="Rectangle 22">
              <path d={svgPaths.p32d95d00} fill="var(--fill-0, #808080)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="34" id="filter0_d_7_667" width="175" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_7_667" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_7_667" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[1256px] not-italic text-[14px] text-white top-[101px] w-[159px]">Back to Application</p>
    </div>
  );
}

function Div3() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-[54.5px] top-0 w-[262.484px]" data-name="div">
      <p className="absolute font-['Poppins:Bold',sans-serif] h-[28px] leading-[28px] left-[-0.5px] not-italic text-[20px] text-white top-[10px] w-[263px]">Barangay E-Ayuda Portal</p>
    </div>
  );
}

function Div4() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[48px] left-[36px] top-[16px] w-[316.984px]" data-name="div">
      <Div3 />
    </div>
  );
}

function Button9() {
  return <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[44px] left-0 top-0 w-[33.5px]" data-name="button" />;
}

function Frame8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[17.5px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
        <g id="Frame">
          <g clipPath="url(#clip0_7_520)">
            <path d={svgPaths.p35c66700} fill="var(--fill-0, white)" id="Vector" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_7_520">
            <path d="M0 0H17.5V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg7() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center justify-center left-0 top-[3.5px] w-[17.5px]" data-name="svg">
      <Frame8 />
    </div>
  );
}

function I7() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[28px] left-[8px] top-[8px] w-[17.5px]" data-name="i">
      <Svg7 />
    </div>
  );
}

function Span() {
  return (
    <div className="absolute bg-[#ef4444] border-0 border-[#e5e7eb] border-solid left-[17.5px] rounded-[9999px] size-[20px] top-[-4px]" data-name="span">
      <p className="absolute font-['Poppins:Regular',sans-serif] h-[17px] leading-[normal] left-[12.95px] not-italic text-[12px] text-center text-white top-px translate-x-[-50%] w-[13px]">3</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[44px] left-0 top-0 w-[33.5px]" data-name="button">
      <I7 />
      <Span />
    </div>
  );
}

function Div5() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[32px] left-[49.5px] top-[6px] w-[121.375px]" data-name="div">
      <p className="absolute font-['Poppins:Medium',sans-serif] h-[20px] leading-[20px] left-[40.38px] not-italic text-[14px] text-white top-[6px] w-[146px]">Barangay Secretary</p>
      <div className="absolute h-[23px] left-[6.38px] top-[6px] w-[26px]" data-name="566494526_1766565070685790_8900391113392313279_n-fotor-20251014235853 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={img56649452617665650706857908900391113392313279NFotor202510142358531} />
      </div>
    </div>
  );
}

function Div6() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[44px] left-[-85.13px] top-0 w-[170.875px]" data-name="div">
      <Button10 />
      <Div5 />
    </div>
  );
}

function Div7() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[44px] left-[1245.13px] top-[18px] w-[170.875px]" data-name="div">
      <Button9 />
      <Div6 />
    </div>
  );
}

function Div8() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] border-0 border-[#e5e7eb] border-solid h-[80px] left-0 top-0 w-[1440px]" data-name="div">
      <Div4 />
      <Div7 />
      <div className="absolute h-[63px] left-[15px] pointer-events-none rounded-[194px] top-[8px] w-[66px]" data-name="e-ayuda logo 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[194px] size-full" src={imgEAyudaLogo2} />
        <div aria-hidden="true" className="absolute border border-black border-solid inset-0 rounded-[194px]" />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-[#1e3c72] border-[#e5e7eb] border-[0px_0px_1px] border-solid h-[81px] left-0 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] top-0 w-[1440px]" data-name="header">
      <Div8 />
    </div>
  );
}

function Body() {
  return (
    <div className="bg-[#f9fafb] h-[714px] relative shrink-0 w-[1440px]" data-name="body">
      <div aria-hidden="true" className="absolute border-0 border-[#e5e7eb] border-solid inset-0 pointer-events-none" />
      <Div2 />
      <Header />
    </div>
  );
}

export default function Frame9() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="Frame">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Body />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#ced4da] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}