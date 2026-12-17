import React from "react"
import * as styles from "./SFSkyline.module.css"

const base = 804
const glass = "url(#sf-glass)"
const copper = "url(#sf-copper)"
const shadow = "url(#sf-shadow)"
const stone = "url(#sf-stone)"
const apricot = "url(#sf-apricot)"
const warm = "#e99560"
const amber = "#ffbd80"
const umber = "#753227"

function Paints() {
  const finishes = [
    ["sf-glass", "#b75b3c", "#c7734c", "#97442f"],
    ["sf-copper", "#923d2d", "#ae5238", "#8c392b"],
    ["sf-shadow", "#743126", "#863b2a", "#682d23"],
    ["sf-stone", "#cf7751", "#df9266", "#b45a3e"],
    ["sf-apricot", "#ffd399", "#ffb47b", "#e18a58"],
    ["sf-hillside", "#863d2a", "#793528", "#8f412d"],
  ]
  return (
    <defs>
      {finishes.map(([id, left, middle, right]) => (
        <linearGradient key={id} id={id}>
          <stop stopColor={left} />
          <stop offset=".52" stopColor={middle} />
          <stop offset="1" stopColor={right} />
        </linearGradient>
      ))}
      <linearGradient id="sf-sky" x2="0" y2="1">
        <stop stopColor="#ed8f56" />
        <stop offset="1" stopColor="#f89d5e" />
      </linearGradient>
      <radialGradient id="sf-light" cx=".45" cy=".72" r=".7">
        <stop stopColor="#ffa969" stopOpacity=".32" />
        <stop offset="1" stopColor="#ffa969" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sf-haze" x2="0" y2="1">
        <stop stopColor="#df895a" />
        <stop offset=".6" stopColor="#ed9b65" />
        <stop offset="1" stopColor="#da8253" />
      </linearGradient>
      <linearGradient id="sf-ocean" x2="0" y2="1">
        <stop stopColor="#ffc48a" />
        <stop offset="1" stopColor="#ed9b62" />
      </linearGradient>
      <linearGradient id="sf-curtain">
        <stop stopColor="#903a2a" />
        <stop offset=".10" stopColor="#d87a4d" />
        <stop offset=".30" stopColor="#e78b57" />
        <stop offset=".6" stopColor="#b95437" />
        <stop offset=".88" stopColor="#96412d" />
        <stop offset="1" stopColor="#843727" />
      </linearGradient>
      <linearGradient id="sf-sunband">
        <stop stopColor="#ffe0a6" />
        <stop offset=".47" stopColor="#ffb778" />
        <stop offset="1" stopColor="#d9804d" />
      </linearGradient>
    </defs>
  )
}

interface GridProps {
  x: number
  y: number
  width: number
  height: number
  cols: number
  rows: number
  paint?: string
  paneWidth?: number
  paneHeight?: number
}
// A compound path gives a façade one editable shape per window finish.
function Windows({
  x,
  y,
  width,
  height,
  cols,
  rows,
  paint = warm,
  paneWidth = 0.58,
  paneHeight = 0.54,
}: GridProps) {
  const dx = width / cols,
    dy = height / rows
  const panes = ["", "", ""]
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++) {
      const tone = (col + 2 * row) % 9
      const index = tone === 1 ? 1 : tone === 6 ? 2 : 0
      const left = x + (col + (1 - paneWidth) / 2) * dx,
        top = y + (row + (1 - paneHeight) / 2) * dy
      panes[index] +=
        `M${left.toFixed(2)} ${top.toFixed(2)}h${(dx * paneWidth).toFixed(2)}v${(dy * paneHeight).toFixed(2)}h-${(dx * paneWidth).toFixed(2)}Z`
    }
  return (
    <g fill={paint}>
      {panes.map((d, i) => (
        <path key={i} d={d} opacity={[1, 0.72, 0.86][i]} />
      ))}
    </g>
  )
}

interface OfficeProps {
  name: string
  x: number
  y: number
  w: number
  cols: number
  rows: number
  face?: string
  windows?: string
  cap?: number
  side?: number
  inset?: number
  paneWidth?: number
  paneHeight?: number
  bottom?: number
}
function Office({
  name,
  x,
  y,
  w,
  cols,
  rows,
  face = copper,
  windows = warm,
  cap = 0,
  side = 0,
  inset = 4,
  paneWidth,
  paneHeight,
  bottom = base,
}: OfficeProps) {
  return (
    <g>
      <title>{name}</title>
      {cap > 0 && (
        <rect
          x={x + w * 0.17}
          y={y - cap}
          width={w * 0.66}
          height={cap + 1}
          fill={face}
        />
      )}
      <rect x={x} y={y} width={w} height={bottom - y} fill={face} />
      {side > 0 && (
        <rect
          x={x + w - side}
          y={y}
          width={side}
          height={bottom - y}
          fill={shadow}
        />
      )}
      <Windows
        x={x + inset}
        y={y + 4}
        width={w - 2 * inset - side}
        height={bottom - y - 7}
        cols={cols}
        rows={rows}
        paint={windows}
        paneWidth={paneWidth}
        paneHeight={paneHeight}
      />
    </g>
  )
}

function CloudsAndHaze() {
  return (
    <g>
      <g fill="#f2eae3">
        <title>Clouds</title>
        <path d="M1061 200c0-10 15-16 27-12 5-17 21-26 39-26 15 0 29 7 37 20 15-11 40-5 43 16 14-5 28-4 35 3 7 8 1 15-10 15h-150c-14 0-22-6-21-16Z" />
        <path d="M1286 267c0-7 13-12 23-8 5-12 18-17 31-12 6-22 24-33 46-33 16 0 29 8 37 21 18-12 43-3 48 16 10-2 20 4 20 12 1 9-9 14-19 14h-170c-10 0-16-3-16-10Z" />
      </g>
      <g fill="url(#sf-haze)">
        <title>Distant downtown</title>
        <path d="M289 721h24v-84l11-4 14 4v-30h31v115h15V597h13v-7h19v6h17v63h15v-59h7v-5h21v4h14v49h18v157H289Z" />
        <path d="M480 694v-56h28v-22h27v61h15v-66h22v-7h18v8h44v-11l11-5h30v55h22v-59h33v39h29v-28h42v202H480Z" />
        <path d="M869 654h30v-58h26v-64h31v14h26v71h31v-29h23v20h19v-22h9v-5h16v5h14v73h36v-26h34v-42h20v-24h6v-5h23v3h5v68h34v172H869Z" />
        <path d="M1309 687h35v-81l10-7 11 5h20v39h43v-15l9-3 18 4v40h30v136h-176Z" />
      </g>
      <path
        d="M0 753Q70 745 144 767T306 765Q360 758 430 767L489 780V806H0Z"
        fill="url(#sf-ocean)"
      />
      <path
        d="M0 764Q57 749 115 781Q131 773 151 780Q163 789 182 786Q204 780 221 790Q235 791 246 785Q261 780 278 785L290 788Q324 770 348 774L374 780Q397 768 417 780Q450 787 476 778L487 804H0Z"
        fill="#c86946"
      />
    </g>
  )
}

type Cable = [number, number, number, number, number]
function CableRun({
  curve,
  hangers = false,
}: {
  curve: Cable
  hangers?: boolean
}) {
  const [x0, y0, x1, y1, controlY] = curve
  const wires = []
  if (hangers)
    for (let x = Math.max(8, x0 + 12); x < x1 - 5; x += 13.5) {
      const t = (x - x0) / (x1 - x0)
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * controlY + t * t * y1
      const deck = 743 + (x - 209) ** 2 * 0.000105
      if (y < deck - 2)
        wires.push(`M${x.toFixed(1)} ${y.toFixed(1)}V${deck.toFixed(1)}`)
    }
  return (
    <g fill="none">
      <path d={wires.join("")} stroke="#aa5439" strokeWidth=".85" />
      <path
        d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${controlY} ${x1} ${y1}`}
        stroke="#793827"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
    </g>
  )
}

function BridgeTower({ transform }: { transform: string }) {
  const openings = [
    [23, 31],
    [68, 31],
    [115, 36],
    [167, 37],
  ]
  const holes = openings
    .map(
      ([y, h]) =>
        `M14 ${y + h}V${y + 7}Q14 ${y} 21 ${y}H38Q45 ${y} 45 ${y + 7}V${y + h}Z`,
    )
    .join("")
  return (
    <g transform={transform}>
      <path
        d={`M5 252L7 9H9V3Q10 -2 13 2L15 8H43L45 2Q48 -2 49 3V8H52L55 252H45V210H14V252Z${holes}`}
        fill={copper}
        fillRule="evenodd"
      />
      <path d="M7 11H11L11 252H5Z" fill="#80372b" />
      <path d="M48 9H52L55 252H49Z" fill="#743026" />
      <path
        d="M14 210L45 243M45 210L14 243M14 232L34 252M45 232L25 252"
        fill="none"
        stroke="#833927"
        strokeWidth="3.2"
      />
      <path d="M3 252h52l4 10H0Z" fill={shadow} />
    </g>
  )
}

function GoldenGateBridge() {
  const truss = []
  for (let x = -6; x < 495; x += 12) {
    const at = (v: number) => 743 + (v - 209) ** 2 * 0.000105
    truss.push(
      `M${x} ${at(x) + 3}l6 5.6 6 -5.6M${x} ${at(x) + 8.6}l6 -5.6 6 5.6`,
    )
  }
  return (
    <g>
      <title>Golden Gate Bridge</title>
      <CableRun curve={[-165, 765, 173, 545, 774]} hangers />
      <CableRun curve={[-165, 772, 173, 596, 777]} />
      <CableRun curve={[211, 546, 478, 749, 741]} hangers />
      <CableRun curve={[211, 594, 478, 751, 757]} />
      <CableRun curve={[190, 744, 411, 640, 757]} />
      <CableRun curve={[215, 746, 411, 671, 760]} />
      <CableRun curve={[436, 640, 515, 742, 720]} hangers />
      <CableRun curve={[436, 671, 515, 753, 731]} />
      <BridgeTower transform="translate(404 636) scale(.655 .61)" />
      <BridgeTower transform="translate(163 543)" />
      <path
        d="M-8 748Q209 738.5 499 752.4"
        fill="none"
        stroke="#743021"
        strokeWidth="3.3"
      />
      <path
        d={truss.join("")}
        fill="none"
        stroke="#853723"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M-8 757Q209 746.8 499 760.8"
        fill="none"
        stroke="#823627"
        strokeWidth="2.6"
      />
    </g>
  )
}

function SalesforceTower() {
  const shell =
    "M795 804C795 691 795 532 805.6 418Q811.6 373 816.3 360Q818 356.6 838.6 356.6Q859.6 356.6 862.1 360Q869 386 872.5 418C883.4 535 882.4 685 883 804Z"
  const bands = []
  for (let y = 360; y < 804; y += y < 416 ? 5.2 : 9.65) {
    const crown = y < 416
    bands.push(
      <path
        key={y}
        d={`M795 ${y + 1}Q838.8 ${y - 2.2} 883 ${y + 1}`}
        fill="none"
        stroke={crown ? "#753426" : "url(#sf-sunband)"}
        strokeWidth={crown ? 2.1 : 1.85}
      />,
    )
  }
  return (
    <g>
      <title>Salesforce Tower</title>
      <defs>
        <clipPath id="sf-salesforce-outline">
          <path d={shell} />
        </clipPath>
      </defs>
      <path d={shell} fill="url(#sf-curtain)" />
      <g clipPath="url(#sf-salesforce-outline)">
        <path
          d="M800 356H865L873 416Q835 412 805 418Z"
          fill="url(#sf-sunband)"
        />
        <path d="M826 358H837L830.3 804H809Z" fill="#fca26a" opacity=".29" />
        <path d="M847 357H856L870 804H846Z" fill="#783426" opacity=".2" />
        {bands}
        <path d="M829.4 357H834L832.5 415H825Z" fill="#ffd199" />
        <path d="M836 357H838L835.4 415H833Z" fill="#8e412d" />
        <path
          d="M805 417Q839 412 873 417"
          fill="none"
          stroke="#883a29"
          strokeWidth="2.6"
        />
        <path
          d="M816 361C803.3 420 798.6 602 798.5 791M862 361C878.5 443 879.4 612 881 790"
          fill="none"
          stroke="#8a3d2d"
          strokeWidth="2.2"
        />
      </g>
    </g>
  )
}

function TransamericaPyramid() {
  const levels = []
  for (let y = 521; y < 790; y += 9.8) {
    const t = (y - 515) / 285,
      left = 1106 - 34.4 * t,
      right = 1117 + 33 * t
    levels.push(
      <path
        key={y}
        d={`M${left + 1.3} ${y}H${right - 1.3}l.48 4.6H${left + 0.75}Z`}
        fill={shadow}
      />,
    )
  }
  return (
    <g>
      <title>Transamerica Pyramid</title>
      <path
        d="M1091.6 622V515H1104V639ZM1120.3 514.5H1132.4V641L1122 629Z"
        fill={copper}
      />
      <path
        d="M1071.7 800L1104.8 515.2L1111.1 430.5H1112.5L1123.4 515.2L1153.2 800Z"
        fill={apricot}
      />
      <path
        d="M1111.7 431L1124 515.6L1153.2 800H1145.1L1117.7 515.8L1111.5 509Z"
        fill={shadow}
      />
      <path d="M1104.9 516L1108.4 515.3L1077.2 800H1071.7Z" fill="#ffd08a" />
      {levels}
    </g>
  )
}

function RibbedOffice({
  x,
  y,
  w,
  rows,
  light = false,
}: {
  x: number
  y: number
  w: number
  rows: number
  light?: boolean
}) {
  const dx = w * 0.085
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={base - y}
        fill={light ? apricot : copper}
      />
      <rect
        x={x + w * 0.76}
        y={y}
        width={w * 0.24}
        height={base - y}
        fill={light ? stone : shadow}
      />
      <Windows
        x={x + dx * 0.35}
        y={y + 4}
        width={w * 0.73}
        height={base - y - 6}
        cols={1}
        rows={rows}
        paint={light ? umber : amber}
        paneWidth={0.96}
        paneHeight={light ? 0.48 : 0.27}
      />
    </g>
  )
}

function Downtown() {
  return (
    <g>
      <title>Downtown San Francisco</title>
      <path d="M490 804V549L530 555.8V804Z" fill={glass} />
      <path
        d="M507.4 553V804M510.4 553V804"
        stroke="#a55337"
        strokeWidth="1.5"
      />
      <Office
        name="Western stepped high-rise"
        x={565.5}
        y={501.5}
        w={52}
        cap={5.4}
        cols={5}
        rows={35}
        face={copper}
        windows="#c67951"
        side={8}
      />
      <Office
        name="Western narrow tower"
        x={513}
        y={578}
        w={41}
        cols={3}
        rows={27}
        face={shadow}
        windows={warm}
        side={3}
      />
      <path d="M513 741V579H533V591H518V741Z" fill={apricot} />
      <rect x="517" y="582" width="12.2" height="6.5" fill={shadow} />
      <Office
        name="West downtown office"
        x={580}
        y={523}
        w={46}
        cols={4}
        rows={32}
        face={shadow}
        windows="#e28f5b"
        side={5}
      />
      <path d="M581 694V522H625V526H602V538H584V694Z" fill={apricot} />
      <rect x="586" y="526.3" width="12.2" height="8.2" fill={copper} />
      <Office
        name="Rear Market Street office"
        x={650.2}
        y={571.2}
        w={52.5}
        cols={4}
        rows={31}
        face={glass}
        windows="#eb9860"
        paneWidth={0.78}
        paneHeight={0.43}
      />
      <Office
        name="Setback tower with antenna"
        x={718}
        y={522.8}
        w={62}
        cols={5}
        rows={33}
        face={glass}
        windows="#944431"
        side={12}
      />
      <path
        d="M735 523V514H745.5V503.8H753L755.7 500.8V477H757.6V500.8L760 504V514H768.2V523Z"
        fill={copper}
      />
      <rect x="733.6" y="522.8" width="12.5" height="81.2" fill={copper} />
      <Office
        name="Shouldered office near Salesforce Tower"
        x={732}
        y={588.2}
        w={72.7}
        cols={7}
        rows={20}
        face={glass}
        windows="#a45139"
        side={19}
      />
      <SalesforceTower />
      <Office
        name="East downtown setback tower"
        x={985.2}
        y={517.4}
        w={56.5}
        cap={16}
        cols={4}
        rows={27}
        face={copper}
        windows={amber}
        side={5}
      />
      <Office
        name="Dark eastern high-rise"
        x={1248.2}
        y={488.6}
        w={95.6}
        cap={12.9}
        cols={8}
        rows={32}
        face={shadow}
        windows="#e88a56"
        side={9}
        inset={12}
        paneWidth={0.49}
      />
      <g>
        <title>Eastern banded office</title>
        <g transform="translate(1363.5 575.2) scale(.463 .832) translate(-541.08627 -431.05011)">
          <path
            d="M 545.28388,706.1903 H 664.33483 V 456.4552 H 545.28388 v 249.7351"
            fill={glass}
          />
          <path
            d="M 668.53156,459.84613 H 541.08627 V 443.4625 h 127.44529 v 16.38363"
            fill={glass}
          />
          <path
            d="m 652.76039,431.05011 h -95.90207 v 12.41239 h 95.90207 v -12.41239"
            fill={copper}
          />
        </g>
        <Windows
          x={1367.7}
          y={590.1}
          width={51.2}
          height={211}
          rows={25}
          cols={4}
          paint="#f7b17b"
          paneWidth={0.83}
          paneHeight={0.5}
        />
      </g>
      <Office
        name="Financial District grid tower"
        x={1149.8}
        y={602.4}
        w={74.3}
        cap={8.4}
        cols={7}
        rows={18}
        face={copper}
        windows="#eb9c66"
        side={5}
        paneWidth={0.43}
        paneHeight={0.57}
      />
      <path d="M1180 804V707H1213V804Z" fill={shadow} />
      <Office
        name="Slender office at west end"
        x={470.2}
        y={670}
        w={35.6}
        cols={4}
        rows={17}
        face={glass}
        windows="#ed9c61"
        side={3}
        inset={3}
      />
      <Office
        name="Stone and glass office"
        x={597.8}
        y={659.4}
        w={59.4}
        cols={7}
        rows={18}
        face={apricot}
        windows="#984630"
        side={7}
        paneHeight={0.6}
      />
      {[607, 619.5, 632.1, 644.5].map(x => (
        <rect key={x} x={x} y="660" width="1.35" height="143" fill="#bb6a43" />
      ))}
      <path d="M601 659V648H644V659Z" fill={apricot} />
      <path d="M642 660V647H666V660H678V804H657V660Z" fill={shadow} />
      <RibbedOffice x={688} y={622.7} w={85} rows={23} />
      <path d="M688 624V618H703V613H748V620H752V624Z" fill={apricot} />
      <rect x="750" y="612.7" width="22.6" height="11.5" fill={shadow} />
      <RibbedOffice x={532} y={698.4} w={65.8} rows={14} light />
      <path d="M531 703V694H581V703Z" fill={apricot} />
      <Office
        name="Tower at Mission Street"
        x={781.6}
        y={693.2}
        w={50.6}
        cols={5}
        rows={16}
        face={copper}
        windows="#d68050"
        side={7}
      />
      <Office
        name="Low central office tower"
        x={830.4}
        y={647.8}
        w={63}
        cols={4}
        rows={24}
        face={shadow}
        windows="#e08650"
        side={11}
        inset={12}
      />
      <rect x="839.3" y="641.8" width="36.4" height="6.1" fill={apricot} />
      <Office
        name="Light-ribbed office"
        x={884.3}
        y={577.8}
        w={66.4}
        cap={14.3}
        cols={5}
        rows={31}
        face={shadow}
        windows="#d77b4d"
        side={6}
      />
      {[889.1, 900.3, 912.3, 924.1, 936.2].map((x, i) => (
        <path
          key={x}
          d={`M${x} 804V582H${x + 6 + (i % 2)}V586H${x + 2.7}V804Z`}
          fill={apricot}
        />
      ))}
      <Office
        name="Short office east of Salesforce"
        x={950.7}
        y={682.6}
        w={66.8}
        cols={7}
        rows={17}
        face={stone}
        windows={amber}
        paneWidth={0.72}
      />
      <Office
        name="Sunlit office west of the pyramid"
        x={998.5}
        y={629.5}
        w={65.7}
        cap={9.5}
        cols={4}
        rows={20}
        face={shadow}
        windows={amber}
        side={5}
        paneWidth={0.8}
        paneHeight={0.46}
      />
      <rect x="1014.2" y="620.1" width="26" height="9" fill={apricot} />
      <TransamericaPyramid />
      <Office
        name="Eastern office annex"
        x={1210}
        y={663.5}
        w={93.8}
        cols={5}
        rows={16}
        face={copper}
        windows="#d57c4c"
        side={5}
      />
      <Office
        name="Embarcadero office"
        x={1205.5}
        y={666.6}
        w={68.1}
        cols={4}
        rows={19}
        face={shadow}
        windows={amber}
        paneWidth={0.8}
        paneHeight={0.57}
      />
      <rect x="1219.6" y="655.3" width="44.6" height="9.6" fill={apricot} />
      <Office
        name="Hill foot mid-rise"
        x={1315.6}
        y={691.6}
        w={33.3}
        cols={4}
        rows={11}
        face={stone}
        windows={umber}
      />
      <Office
        name="Market Street foreground block"
        x={843}
        y={739.4}
        w={105.2}
        cols={10}
        rows={7}
        side={22}
        face={apricot}
        windows={umber}
        inset={3}
      />
      <rect x="878" y="726.4" width="46.8" height="14" fill={apricot} />
      <Windows
        x={882}
        y={731.2}
        width={39}
        height={6.4}
        rows={1}
        cols={6}
        paint={umber}
      />
      <Office
        name="Western shops"
        x={531.2}
        y={780}
        w={78.4}
        cols={8}
        rows={2}
        face={apricot}
        windows={umber}
        inset={3}
      />
      <Office
        name="Market Street shops"
        x={729.8}
        y={783.8}
        w={53.6}
        cols={6}
        rows={2}
        face={shadow}
        windows={amber}
        inset={4}
      />
      <Office
        name="Pyramid foreground block"
        x={1011.9}
        y={765}
        w={84.7}
        cols={8}
        rows={4}
        face={stone}
        windows={umber}
        inset={3}
      />
      <Office
        name="Eastern waterfront shops"
        x={1207.3}
        y={778.2}
        w={62.2}
        cols={7}
        rows={2}
        face={apricot}
        windows={umber}
        inset={3}
      />
      <Office
        name="Low waterfront houses"
        x={1122.8}
        y={788.1}
        w={66.7}
        cols={8}
        rows={1}
        face={stone}
        windows={umber}
      />
    </g>
  )
}

function Cypress({
  x,
  y,
  scale = 1,
}: {
  x: number
  y: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-1.6 1L-2.4-8-9-15-7-15-2-11-3-18H-.7L.9-10 6-16 8-16 2.1-7 2.4 1Z"
        fill="#733527"
      />
      <path
        d="M-12-12.1C-18-12-18.4-19.2-13.4-20.5C-14.4-24.5-10.1-27.1-6.9-25.4C-5.2-31.6 3.2-31.7 5.8-26.6C11.6-28.5 16.5-24.1 15.3-20.4C21.6-16.9 17.1-10.2 11.1-12.6Q7.8-9.9 4.3-12.4Q-.8-16.1-4.7-13Q-7.9-10-12-12.1Z"
        fill={shadow}
      />
    </g>
  )
}

function CoitTower() {
  return (
    <g>
      <title>Coit Tower</title>
      <path d="M1510.6 655L1513.7 568.3H1537.8L1540.3 655Z" fill={apricot} />
      <path d="M1533 568.2H1538L1540.3 655H1531.3Z" fill={copper} />
      <path
        d="M1514 568.9L1514.7 555.8Q1525.4 553.1 1536.2 555.8L1537.6 569Z"
        fill={stone}
      />
      <path
        d="M1514.9 556.6Q1524.9 554.5 1536.2 556.4V558.1Q1525 556.7 1514.9 558.6Z"
        fill="#ffd29a"
      />
      {[1517.4, 1524.8, 1532.2].map((x, i) => (
        <g key={x} fill={i === 2 ? umber : shadow}>
          <path d={`M${x} 566V561.1q1.45-3.7 2.9 0v4.9Z`} />
          <path d={`M${x - 1.2} 590V576q1.95-5.85 3.9 0v14Z`} />
        </g>
      ))}
      <path d="M1518.4 593.5L1517.3 649H1520L1520.5 593.5Z" fill="#f9b17c" />
    </g>
  )
}

// The houses step down the hill in three overlapping rows.
type HousePlan = [number, number, number, number, string]
const hillsideRows: HousePlan[][] = [
  [
    [1302, 766, 38, 3, glass],
    [1341, 751, 51, 4, copper],
    [1393, 734, 37, 3, stone],
    [1417, 711, 46, 4, apricot],
    [1451, 725, 36, 3, stone],
    [1474, 700, 59, 5, glass],
    [1486, 687, 40, 3, stone],
    [1531, 718, 34, 3, copper],
    [1550, 700, 36, 3, stone],
    [1586, 718, 42, 4, copper],
  ],
  [
    [1282, 756, 45, 4, stone],
    [1320, 770, 43, 3, glass],
    [1362, 760, 47, 4, copper],
    [1393, 745, 55, 4, stone],
    [1450, 731, 31, 3, apricot],
    [1478, 748, 40, 3, stone],
    [1501, 721, 37, 3, glass],
    [1531, 717, 33, 3, apricot],
    [1554, 731, 70, 6, stone],
  ],
  [
    [1300, 782, 43, 3, apricot],
    [1334, 777, 37, 3, copper],
    [1368, 783, 56, 5, apricot],
    [1387, 769, 35, 3, stone],
    [1426, 774, 43, 3, apricot],
    [1452, 756, 42, 4, stone],
    [1480, 758, 40, 3, glass],
    [1518, 750, 41, 3, apricot],
    [1550, 738, 53, 5, stone],
    [1598, 759, 26, 2, glass],
  ],
]
function TelegraphHill() {
  return (
    <g>
      <title>Telegraph Hill</title>
      <CoitTower />
      <path
        d="M1282 783C1327 744 1349 741 1374 720Q1401 698 1424 683Q1467 654 1516 649C1551 645 1590 658 1619 681V806H1282Z"
        fill="url(#sf-hillside)"
      />
      {[
        [1390, 711, 0.7],
        [1412, 696, 0.65],
        [1441, 681, 0.75],
        [1462, 666, 0.84],
        [1492, 655, 0.92],
        [1554, 655, 1.01],
        [1587, 669, 0.94],
      ].map(([x, y, scale]) => (
        <Cypress key={x} x={x} y={y + 2} scale={scale} />
      ))}
      <path
        d="M1317 771C1355 744 1393 735 1417 718Q1451 694 1483 692Q1501 690 1539 685Q1585 675 1619 696V805H1317Z"
        fill="#9c4a32"
        opacity=".49"
      />
      {hillsideRows.map((row, i) => (
        <g key={i}>
          {row.map(([x, y, w, cols, face], j) => (
            <g key={x}>
              {j % 3 === 1 && (
                <rect
                  x={x + w * 0.22}
                  y={y - 5.8}
                  width={w * 0.56}
                  height="6.2"
                  fill={face}
                />
              )}
              <rect x={x} y={y} width={w} height={805 - y} fill={face} />
              <rect
                x={x + w * 0.79}
                y={y}
                width={w * 0.21}
                height={805 - y}
                fill="#983f2d"
                opacity=".36"
              />
              <Windows
                x={x + 2.3}
                y={y + 3}
                width={w * 0.73}
                height={Math.min(805 - y - 4, 24)}
                cols={cols}
                rows={y > 777 ? 1 : 2}
                paint={face === copper ? "#d28254" : "#9b4a32"}
                paneWidth={0.5}
                paneHeight={0.62}
              />
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

// Small clumps of foliage join the bases of buildings along the waterfront.
function Shrubs({
  x,
  y,
  w,
  h,
}: {
  x: number
  y: number
  w: number
  h: number
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${w / 100} ${h / 26})`}
      fill={shadow}
      d="M0 26Q1 19 8 20Q10 14 16 15C17 8 23 7 27 9Q30 3 36 7C41-3 52-2 57 6Q63 3 67 11Q74 7 80 15Q86 13 90 20Q98 18 100 26Z"
    />
  )
}

export default function SFSkyline() {
  // Uniform scaling aligns the waterfront to the bottom of the shared skyline viewBox.
  const scale = 1599 / 1618
  return (
    <svg
      className={styles.skyline}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1599 723"
      role="img"
      aria-label="San Francisco skyline at sunset"
    >
      <title>San Francisco skyline at sunset</title>
      <desc>
        The Golden Gate Bridge spans the bay beside Salesforce Tower and the
        Transamerica Pyramid. Coit Tower overlooks the hillside homes of
        Telegraph Hill.
      </desc>
      <Paints />
      <g transform={`translate(0 ${723 - 817 * scale}) scale(${scale})`}>
        <CloudsAndHaze />
        <GoldenGateBridge />
        <Downtown />
        <TelegraphHill />
        <Shrubs x={366} y={779} w={146} h={27} />
        <Shrubs x={587} y={791} w={54} h={15} />
        <Shrubs x={684} y={793} w={49} h={12} />
        <Shrubs x={1302} y={785} w={66} h={21} />
        <path
          d="M1407 806Q1415 794 1425 796Q1427 786 1438 788Q1445 776 1456 781Q1463 771 1474 777Q1483 771 1491 780Q1502 774 1510 784Q1522 778 1529 770Q1535 760 1546 764Q1550 752 1561 759Q1573 751 1579 759Q1591 753 1599 765Q1610 758 1619 766V807Z"
          fill={shadow}
        />
      </g>
      <rect
        className={styles.box}
        x="115.81"
        y="71.41"
        width="462"
        height="252"
        fill="#232323"
      />
      <polygon
        points="62.66 75.66 60.56 87.72 62.66 87.72 64.82 76.18 62.66 75.66"
        fill="#a83226"
      />
      <polygon
        points="89.72 76.49 91.81 88.55 89.72 88.55 87.55 77.01 89.72 76.49"
        fill="#a83226"
      />
      <path
        className={styles.box}
        d="M114.76,99.82a.55.55,0,0,1-.28-.07L98.6,90.42a.54.54,0,0,1-.27-.73.51.51,0,0,1,.27-.27c6.29-3.19,15.86-8.08,16.47-8.52a.54.54,0,0,1,.77.08.55.55,0,0,1-.06.76c-.49.43-11.26,5.91-15.79,8.21l15,8.81a.54.54,0,0,1,.2.74h0A.54.54,0,0,1,114.76,99.82Zm.34-18.88Z"
        fill="#a83226"
      />
      <path
        d="M69.09,50.17c-9.38.26-16.84,4.9-17.47,13.42s5.12,17.06,24.4,17.27,29.05-16.43,29.05-16.43l34.94-10-2-4h-34.6S84.83,49.73,69.09,50.17Z"
        fill="#a83226"
      />
      <path
        d="M51.62,63.43a16.41,16.41,0,0,0,.11,3.43c4.65.52,10.3-.78,14.75-1.08a9,9,0,0,0,4.76-1.2,6.51,6.51,0,0,0,2.39-4.47,11.71,11.71,0,0,0-3.62-10H69C59.57,50.41,52.25,54.9,51.62,63.43Z"
        fill="#771b1b"
      />
      <path
        d="M70,50.13H68.71a11.56,11.56,0,0,1,2.68,9A6.51,6.51,0,0,1,69,63.6a9.81,9.81,0,0,1-4.76,1.83c-3.79.25-8.45.61-12.63.57a6,6,0,0,0,.1.85c4.65.52,9.47-.13,13.92-.42a13,13,0,0,0,5.59-1.86,6.51,6.51,0,0,0,2.39-4.47A11.75,11.75,0,0,0,70,50.13Z"
        fill="#e25b4d"
      />
      <path
        d="M73.73,51.32c.14-.41,1.64-12,1.64-12h2.14L79.65,52Z"
        fill="#a83226"
      />
      <polygon
        points="136.16 50.43 140.01 43.42 141.78 43.42 140.01 54.44 136.16 50.43"
        fill="#a83226"
      />
      <polygon
        points="76.02 37.59 34.52 35.31 31.47 38.3 76.02 38.74 76.02 37.59"
        fill="#771b1b"
      />
      <polygon
        points="77.06 38.57 118.08 38.71 120.98 36.03 77.02 37.6 77.06 38.57"
        fill="#771b1b"
      />
      <path
        d="M78.6,38.34a2,2,0,1,1-2-2A2,2,0,0,1,78.6,38.34Z"
        fill="#e25b4d"
      />
      <polygon
        points="139.91 43.42 133.22 39.11 133.79 36.62 140.69 42.85 139.91 43.42"
        fill="#771b1b"
      />
      <polygon
        points="141.75 43.87 148 48.79 147.2 51.22 140.92 44.36 141.75 43.87"
        fill="#771b1b"
      />
      <path
        d="M51.6,87l47.4.73v2.6l-48.11-1.66s-3-.52-4.06-2.92a7.65,7.65,0,0,1-.73-4.05,11.07,11.07,0,0,0,2.08,3.43C50,87.2,51.6,87,51.6,87Z"
        fill="#a83226"
      />
      <path
        d="M57.44,55.15a7,7,0,0,0-2.77,4.52,2.45,2.45,0,0,0,.54,2.11,2.08,2.08,0,0,0,2.6-.08,5.49,5.49,0,0,0,1.53-2.34,7.54,7.54,0,0,1,1.35-2.47c.91-1,2.29-1.32,3.32-2.15a1.6,1.6,0,0,0,.71-1.5C64.11,50.89,58.39,54.41,57.44,55.15Z"
        fill="#a83226"
      />
      <path
        d="M141.47,45.39l-.78-.31-3,6.88-34.94,10S93,78.6,73.69,78.39C64,78.28,57.78,76.1,54,72.87c3.25,4.54,10,7.87,22,8,19.27.2,29.05-16.43,29.05-16.43l34.94-10Z"
        fill="#771b1b"
      />
      <path
        d="M143.06,43.61a2,2,0,1,1-2-2A2,2,0,0,1,143.06,43.61Z"
        fill="#e25b4d"
      />
      <path
        d="M87.79,60.12a14,14,0,0,0-6.86,0,2.76,2.76,0,0,0-1.59,1.06c-1,1.54,1,3.56.37,5.27-.41,1.21-1.85,1.67-3.1,1.93A67.33,67.33,0,0,1,52.1,69a12.74,12.74,0,0,0,1.37,3.06q14.61-.33,29.2-1.51c1-.08,2.25-.32,2.59-1.29.43-1.2-.88-2.78,0-3.69a2,2,0,0,1,1.74-.32,25.51,25.51,0,0,1,9.24,3.17A15.5,15.5,0,0,1,99.61,71a39.79,39.79,0,0,0,4.15-4.74A56.21,56.21,0,0,0,87.79,60.12Z"
        fill="#e25b4d"
      />
      <path
        d="M75,53a9.63,9.63,0,0,0,3.63,0,77.94,77.94,0,0,1,14,.18,14.72,14.72,0,0,0,4.14-.09c.45-.09,1-.34,1-.8s-.72-.8-1.29-.82c-1.18,0-2.36.12-3.54.2a51.51,51.51,0,0,1-10.16-.33A34.92,34.92,0,0,0,76,51c-.53,0-1.42-.1-1.83.32C73.47,52,74.26,52.78,75,53Z"
        fill="#a83226"
      />
      <rect
        className={styles.box}
        x="115.81"
        y="71.41"
        width="462"
        height="79"
        fill="#1a1a1a"
      />

      {/* text */}
      <text
        className={styles.text}
        transform="translate(125.81 130.35)"
        fontSize="64"
        fill="#eb9459"
        fontFamily="Calibre-Medium, Calibre"
        fontWeight="100"
      >
        {" "}
        contact{" "}
      </text>
      <text
        className={styles.text}
        transform="translate(125.81 184.85)"
        fontSize="32"
        fill="#efedec"
        fontFamily="Avenir-Medium, Avenir"
        fontWeight="100"
      >
        {" "}
        location: san francisco{" "}
      </text>
      <text
        className={styles.text}
        transform="translate(125.81 223.29)"
        fontSize="32"
        fill="#efedec"
        fontFamily="Avenir-Medium, Avenir"
        fontWeight="100"
      >
        {" "}
        email: smitp505@gmail.com{" "}
      </text>

      {/* links */}
      <a href="https://www.linkedin.com/in/smit-patel-uoft/">
        <path
          className={styles.link}
          d="M141.73,278.64a18,18,0,1,0,18,18A18,18,0,0,0,141.73,278.64Zm-3,24h-3v-9h3Zm-1.5-10.34a1.67,1.67,0,1,1,1.65-1.66A1.65,1.65,0,0,1,137.23,292.3Zm12,10.34h-3v-4.29c0-2.83-3-2.59-3,0v4.29h-3v-9h3v1.64c1.31-2.43,6-2.61,6,2.32Z"
          fill="#efedec"
        />
      </a>
      <a href="https://github.com/smite1921">
        <path
          className={styles.link}
          d="M193.88,278.64a18.45,18.45,0,0,0-5.83,36c.92.18,1.22-.4,1.22-.88v-3.44c-5.14,1.12-6.21-2.18-6.21-2.18a4.9,4.9,0,0,0-2.05-2.7c-1.67-1.14.13-1.12.13-1.12a3.89,3.89,0,0,1,2.83,1.9,3.93,3.93,0,0,0,5.37,1.54,3.9,3.9,0,0,1,1.17-2.47c-4.1-.47-8.41-2.05-8.41-9.12a7.13,7.13,0,0,1,1.91-4.95,6.6,6.6,0,0,1,.17-4.89s1.56-.49,5.08,1.89a17.52,17.52,0,0,1,9.24,0c3.53-2.38,5.07-1.89,5.07-1.89a6.64,6.64,0,0,1,.19,4.89,7.13,7.13,0,0,1,1.89,4.95c0,7.09-4.31,8.65-8.42,9.11a4.4,4.4,0,0,1,1.26,3.41v5.07c0,.49.3,1.06,1.24.88a18.46,18.46,0,0,0-5.85-36Z"
          fill="#efedec"
        />
      </a>
      <a href="mailto:smitp505@gmail.com">
        <path
          className={styles.link}
          d="M246,278.64a18,18,0,1,0,18,18A18,18,0,0,0,246,278.64Zm10.49,10.47L246,297.61l-10.48-8.5Zm0,15h-21V291.35l10.5,8.51,10.5-8.51Z"
          fill="#efedec"
        />
      </a>
      <a href="https://www.instagram.com/smit._.p/">
        <path
          className={styles.link}
          d="M302,288.09c-1.11,0-1.44-.06-4.24-.06s-3.14,0-4.24.06c-2.85.13-4.18,1.48-4.31,4.31-.05,1.1-.06,1.43-.06,4.24s0,3.13.06,4.24c.13,2.82,1.45,4.18,4.31,4.31,1.1.05,1.43.06,4.24.06s3.13,0,4.24-.06c2.85-.13,4.17-1.49,4.31-4.31.05-1.11.06-1.44.06-4.24s0-3.14-.06-4.24C306.14,289.57,304.82,288.22,302,288.09ZM297.73,302a5.39,5.39,0,1,1,5.39-5.39A5.39,5.39,0,0,1,297.73,302Zm5.6-9.74a1.26,1.26,0,1,1,1.26-1.26A1.26,1.26,0,0,1,303.33,292.29Zm-2.1,4.35a3.5,3.5,0,1,1-3.5-3.5A3.5,3.5,0,0,1,301.23,296.64Zm-3.5-18a18,18,0,1,0,18,18A18,18,0,0,0,297.73,278.64ZM308.17,301c-.18,3.81-2.3,5.93-6.11,6.1-1.12.06-1.48.07-4.33.07s-3.21,0-4.33-.07c-3.82-.17-5.93-2.29-6.11-6.1-.05-1.12-.06-1.48-.06-4.33s0-3.21.06-4.33c.18-3.82,2.29-5.93,6.11-6.11,1.12-.05,1.48-.06,4.33-.06s3.21,0,4.33.06c3.82.18,5.93,2.3,6.11,6.11.05,1.12.06,1.48.06,4.33S308.22,299.85,308.17,301Z"
          fill="#efedec"
        />
      </a>
    </svg>
  )
}
