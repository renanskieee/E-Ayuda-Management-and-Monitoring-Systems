import imgImage27 from "figma:asset/c9ad8fd63ff99d967d6a65a0897a4a9572845bf1.png";

function Group() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute h-[214px] left-0 top-0 w-[1092px]" data-name="image 27">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage27} />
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

function Group2() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group1 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group2 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group3 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group4 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group5 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-0 top-0">
      <Group6 />
    </div>
  );
}

export default function Group7() {
  return (
    <div className="relative size-full">
      <Group8 />
    </div>
  );
}