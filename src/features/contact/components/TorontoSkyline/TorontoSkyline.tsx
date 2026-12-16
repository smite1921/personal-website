import React from "react"
import * as styles from "./TorontoSkyline.module.css"

export default function TorontoSkyline() {
  return (
    <svg
      className={styles.skyline}
      viewBox="0 0 1599 723"
      xmlns="http://www.w3.org/2000/svg"
      role="group"
      aria-labelledby="toronto-skyline-title toronto-skyline-description"
    >
      <title id="toronto-skyline-title">Toronto skyline at sunset</title>
      <desc id="toronto-skyline-description">
        The CN Tower rises beside Rogers Centre above Toronto’s downtown
        skyline.
      </desc>
      <defs>
        <linearGradient id="to-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#ed8d54" />
          <stop offset="0.5" stopColor="#f29455" />
          <stop offset="1" stopColor="#fa9955" />
        </linearGradient>
        <radialGradient id="to-afterglow" cx=".45" cy=".65" r=".7">
          <stop offset="0" stopColor="#ffa75d" stopOpacity=".2" />
          <stop offset="1" stopColor="#ffa75d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="to-cloud-white" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#f1eded" />
          <stop offset="1" stopColor="#ebe9e7" />
        </linearGradient>
        <linearGradient id="to-hazy-orange" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#df8151" />
          <stop offset="0.5" stopColor="#e68b54" />
          <stop offset="1" stopColor="#e59359" />
        </linearGradient>
        <linearGradient id="to-hazy-copper" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#d67c4e" />
          <stop offset="0.5" stopColor="#df8653" />
          <stop offset="1" stopColor="#dc8351" />
        </linearGradient>
        <linearGradient id="to-rear-copper" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#9c4f36" />
          <stop offset="0.5" stopColor="#b96341" />
          <stop offset="1" stopColor="#9b4c32" />
        </linearGradient>
        <linearGradient id="to-masonry" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#7b3929" />
          <stop offset="0.5" stopColor="#a34b30" />
          <stop offset="1" stopColor="#85402a" />
        </linearGradient>
        <linearGradient id="to-copper" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#ac5938" />
          <stop offset="0.5" stopColor="#c6764b" />
          <stop offset="1" stopColor="#a45435" />
        </linearGradient>
        <linearGradient id="to-dark-brick" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#622a21" />
          <stop offset="0.5" stopColor="#803824" />
          <stop offset="1" stopColor="#693022" />
        </linearGradient>
        <linearGradient id="to-side-shadow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#6d3024" />
          <stop offset="0.5" stopColor="#713124" />
          <stop offset="1" stopColor="#572a21" />
        </linearGradient>
        <linearGradient id="to-amber-glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#ffd090" />
          <stop offset="1" stopColor="#f1a560" />
        </linearGradient>
        <linearGradient id="to-peach-glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#ffba7e" />
          <stop offset="1" stopColor="#e88b50" />
        </linearGradient>
        <linearGradient id="to-copper-glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#e18e57" />
          <stop offset="1" stopColor="#bd6640" />
        </linearGradient>
        <linearGradient id="to-distant-glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#e09056" />
          <stop offset="1" stopColor="#cc7c4f" />
        </linearGradient>
        <linearGradient id="to-unlit-glass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#773622" />
          <stop offset="1" stopColor="#994e31" />
        </linearGradient>
        <linearGradient id="to-pale-stone" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#ffc18a" />
          <stop offset="0.5" stopColor="#ed9560" />
          <stop offset="1" stopColor="#c86b45" />
        </linearGradient>
        <linearGradient
          id="to-shaded-terracotta"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0" stopColor="#b76243" />
          <stop offset="1" stopColor="#903d2a" />
        </linearGradient>
        <g id="to-west-haze-tower-windows-5" opacity=".82">
          <rect
            x="0"
            y="0"
            width="20.3"
            height="2.1"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-west-tall-windows-5">
          <rect
            x="0"
            y="0"
            width="6.76"
            height="3.55"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="9.62"
            y="0"
            width="6.76"
            height="3.55"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="19.24"
            y="0"
            width="6.76"
            height="3.55"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-west-roof-office-windows-5">
          <rect
            x="0"
            y="0"
            width="14.4"
            height="4.52"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="18.3"
            y="0"
            width="14.4"
            height="4.52"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="36.6"
            y="0"
            width="14.4"
            height="4.52"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-tall-copper-slab-windows-4" opacity=".82">
          <rect
            x="0"
            y="0"
            width="25.6"
            height="2.7"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-arched-crown-windows-8">
          <rect
            x="0"
            y="0"
            width="9.12"
            height="4.59"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="11.38"
            y="0"
            width="9.12"
            height="4.59"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-arched-crown-windows-39">
          <rect
            x="0"
            y="0"
            width="12.2"
            height="4.59"
            fill="url(#to-amber-glass)"
          />
        </g>
        <g id="to-short-stadium-office-windows-5" opacity=".82">
          <rect
            x="0"
            y="0"
            width="38"
            height="4.08"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-stadium-grid-windows-5">
          <rect
            x="0"
            y="0"
            width="9.73"
            height="4.28"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="13.63"
            y="0"
            width="9.73"
            height="4.28"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="27.27"
            y="0"
            width="9.73"
            height="4.28"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-west-of-tower-windows-3" opacity=".82">
          <rect
            x="0"
            y="0"
            width="30.8"
            height="3.75"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-open-roof-tower-windows-3">
          <rect
            x="0"
            y="0"
            width="8.14"
            height="4.37"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="11.58"
            y="0"
            width="8.14"
            height="4.37"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="23.16"
            y="0"
            width="8.14"
            height="4.37"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-west-base-office-windows-5">
          <rect
            x="0"
            y="0"
            width="7.9"
            height="4.52"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="11.25"
            y="0"
            width="7.9"
            height="4.52"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="22.5"
            y="0"
            width="7.9"
            height="4.52"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-west-lantern-windows-10">
          <rect
            x="0"
            y="0"
            width="8.41"
            height="5.82"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="12.31"
            y="0"
            width="8.41"
            height="5.82"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="24.63"
            y="0"
            width="8.41"
            height="5.82"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="36.94"
            y="0"
            width="8.41"
            height="5.82"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-stacked-west-office-windows-12">
          <rect
            x="0"
            y="0"
            width="8.59"
            height="5.94"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="12.23"
            y="0"
            width="8.59"
            height="5.94"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="24.46"
            y="0"
            width="8.59"
            height="5.94"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-three-aerials-windows-13">
          <rect
            x="0"
            y="0"
            width="52.7"
            height="2.86"
            fill="url(#to-unlit-glass)"
          />
        </g>
        <g id="to-copper-crown-windows-9">
          <rect
            x="0"
            y="0"
            width="8.66"
            height="3.47"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="12.32"
            y="0"
            width="8.66"
            height="3.47"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="24.64"
            y="0"
            width="8.66"
            height="3.47"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-wedge-crown-windows-6">
          <rect
            x="0"
            y="0"
            width="6.81"
            height="3.36"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="9.69"
            y="0"
            width="6.81"
            height="3.36"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="19.39"
            y="0"
            width="6.81"
            height="3.36"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-wedge-crown-windows-53">
          <rect
            x="0"
            y="0"
            width="4.5"
            height="2.91"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-horizontal-band-office-windows-6" opacity=".82">
          <rect
            x="0"
            y="0"
            width="51.95"
            height="3"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-pale-roof-windows-4">
          <rect
            x="0"
            y="0"
            width="10.57"
            height="4.59"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="14.47"
            y="0"
            width="10.57"
            height="4.59"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="28.93"
            y="0"
            width="10.57"
            height="4.59"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-cn-east-midrise-windows-5" opacity=".82">
          <rect
            x="0"
            y="0"
            width="27.6"
            height="3.05"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-grid-tower-windows-4">
          <rect
            x="0"
            y="0"
            width="6.92"
            height="4.42"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="10.82"
            y="0"
            width="6.92"
            height="4.42"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="21.65"
            y="0"
            width="6.92"
            height="4.42"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="32.47"
            y="0"
            width="6.92"
            height="4.42"
            fill="url(#to-peach-glass)"
          />
        </g>
        <clipPath id="to-curved-wall">
          <path
            d="M1182.6 799V686.1Q1182.6 636.1 1195 607.1Q1212.6 571.4 1250.6 559.1V799Z"
            fill="#fff"
          />
        </clipPath>
        <g id="to-peach-banded-office-windows-6">
          <rect
            x="0"
            y="0"
            width="16.87"
            height="6.72"
            fill="url(#to-unlit-glass)"
          />
          <rect
            x="20.77"
            y="0"
            width="16.87"
            height="6.72"
            fill="url(#to-shaded-terracotta)"
          />
          <rect
            x="41.53"
            y="0"
            width="16.87"
            height="6.72"
            fill="url(#to-unlit-glass)"
          />
        </g>
        <g id="to-front-centre-west-windows-5" opacity=".82">
          <rect
            x="0"
            y="0"
            width="39.5"
            height="4.47"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-narrow-pair-windows-4">
          <rect
            x="0"
            y="0"
            width="8.2"
            height="4.14"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-narrow-pair-windows-24">
          <rect
            x="0"
            y="0"
            width="7.65"
            height="4.26"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="9.55"
            y="0"
            width="7.65"
            height="4.26"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-stepped-front-office-windows-7">
          <rect
            x="0"
            y="0"
            width="8.05"
            height="5.26"
            fill="url(#to-unlit-glass)"
          />
        </g>
        <g id="to-stepped-front-office-windows-17">
          <rect
            x="0"
            y="0"
            width="8.92"
            height="6.38"
            fill="url(#to-amber-glass)"
          />
          <rect
            x="12.69"
            y="0"
            width="8.92"
            height="6.38"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="25.38"
            y="0"
            width="8.92"
            height="6.38"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-slender-foreground-windows-3">
          <rect
            x="0"
            y="0"
            width="8.01"
            height="4.33"
            fill="url(#to-unlit-glass)"
          />
          <rect
            x="11.4"
            y="0"
            width="8.01"
            height="4.33"
            fill="url(#to-shaded-terracotta)"
          />
          <rect
            x="22.79"
            y="0"
            width="8.01"
            height="4.33"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-dark-eastern-office-windows-5">
          <rect
            x="0"
            y="0"
            width="9.93"
            height="5.5"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="13.83"
            y="0"
            width="9.93"
            height="5.5"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="27.67"
            y="0"
            width="9.93"
            height="5.5"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-east-lantern-windows-7">
          <rect
            x="0"
            y="0"
            width="12"
            height="5.88"
            fill="url(#to-amber-glass)"
          />
        </g>
        <g id="to-east-lantern-windows-30">
          <rect
            x="0"
            y="0"
            width="16.3"
            height="5.88"
            fill="url(#to-peach-glass)"
          />
        </g>
        <g id="to-outer-east-office-windows-5">
          <rect
            x="0"
            y="0"
            width="7.44"
            height="5.82"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="11.34"
            y="0"
            width="7.44"
            height="5.82"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="22.68"
            y="0"
            width="7.44"
            height="5.82"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="34.02"
            y="0"
            width="7.44"
            height="5.82"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="45.36"
            y="0"
            width="7.44"
            height="5.82"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-west-low-rise-windows-4">
          <rect
            x="0"
            y="0"
            width="8.06"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="10.76"
            y="0"
            width="8.06"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="21.52"
            y="0"
            width="8.06"
            height="4.7"
            fill="url(#to-amber-glass)"
          />
          <rect
            x="32.28"
            y="0"
            width="8.06"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="43.04"
            y="0"
            width="8.06"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-east-of-cn-low-rise-windows-4">
          <rect
            x="0"
            y="0"
            width="7.84"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="10.54"
            y="0"
            width="7.84"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="21.08"
            y="0"
            width="7.84"
            height="4.7"
            fill="url(#to-amber-glass)"
          />
          <rect
            x="31.62"
            y="0"
            width="7.84"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="42.16"
            y="0"
            width="7.84"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-centre-low-rise-windows-4">
          <rect
            x="0"
            y="0"
            width="8.68"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="11.38"
            y="0"
            width="8.68"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="22.76"
            y="0"
            width="8.68"
            height="4.7"
            fill="url(#to-amber-glass)"
          />
          <rect
            x="34.14"
            y="0"
            width="8.68"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="45.52"
            y="0"
            width="8.68"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
        </g>
        <g id="to-east-low-rise-windows-4">
          <rect
            x="0"
            y="0"
            width="5.56"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="8.26"
            y="0"
            width="5.56"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
          <rect
            x="16.52"
            y="0"
            width="5.56"
            height="4.7"
            fill="url(#to-amber-glass)"
          />
          <rect
            x="24.78"
            y="0"
            width="5.56"
            height="4.7"
            fill="url(#to-peach-glass)"
          />
          <rect
            x="33.04"
            y="0"
            width="5.56"
            height="4.7"
            fill="url(#to-copper-glass)"
          />
        </g>
        <linearGradient id="to-stadium-shell" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#ffc786" />
          <stop offset="0.52" stopColor="#ffa15d" />
          <stop offset="1" stopColor="#ffd097" />
        </linearGradient>
        <linearGradient id="to-stadium-rim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#ffd19a" />
          <stop offset="0.5" stopColor="#ffb46d" />
          <stop offset="1" stopColor="#ffd19b" />
        </linearGradient>
        <linearGradient
          id="to-stadium-panels"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0" stopColor="#963c28" />
          <stop offset="0.5" stopColor="#ab4730" />
          <stop offset="1" stopColor="#803222" />
        </linearGradient>
        <linearGradient id="to-cn-west" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#ac3d2b" />
          <stop offset="0.5" stopColor="#b74830" />
          <stop offset="1" stopColor="#9d3527" />
        </linearGradient>
        <linearGradient id="to-cn-east" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#813224" />
          <stop offset="0.5" stopColor="#742a20" />
          <stop offset="1" stopColor="#67271e" />
        </linearGradient>
        <linearGradient id="to-cn-concrete" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#b85737" />
          <stop offset="0.3333" stopColor="#ffa862" />
          <stop offset="0.6667" stopColor="#ffd091" />
          <stop offset="1" stopColor="#cf794c" />
        </linearGradient>
        <linearGradient id="to-cn-deck" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#f6a162" />
          <stop offset="0.4" stopColor="#ffd59e" />
          <stop offset="0.69" stopColor="#ffab6a" />
          <stop offset="1" stopColor="#f8b374" />
        </linearGradient>
        <linearGradient
          id="to-cn-window-band"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0" stopColor="#803421" />
          <stop offset="0.5" stopColor="#6b291c" />
          <stop offset="1" stopColor="#823522" />
        </linearGradient>
        <linearGradient id="to-tree-crowns" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#8c3828" />
          <stop offset="0.5" stopColor="#773023" />
          <stop offset="1" stopColor="#643024" />
        </linearGradient>
        <linearGradient id="to-red-seawall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="#aa3929" />
          <stop offset="1" stopColor="#9a3326" />
        </linearGradient>
      </defs>
      <g transform="translate(0 18)">
        <g
          id="to-waterfront"
          transform="matrix(0.987646695491 0 0 0.987646695491 0 -83.907350216183)"
        >
          <g id="to-clouds">
            <title>Clouds</title>
            <path
              d="M1343.48,25.34c20.61-3.67,44,3.94,54,17.6,6.8-5.87,19-8,28.71-4.92s16,11,14.78,18.63c13-10.09,38.87-8.52,49.44,3,4.24,4.61,6,10.87,2.37,15.76-5,6.78-17.42,8-28,8.43-51.32,1.89-94.75,3.83-145,2.66-13.57-.31-47.32,0-47.25-15.25.07-14.28,21.69-18.68,33.76-12.66C1308.56,43.3,1322.23,29.12,1343.48,25.34Z"
              fill="url(#to-cloud-white)"
              transform="translate(39.5 193.4) scale(.949 .953)"
            />
            <path
              d="M1483.21,143.75c4.7-.84,10,.9,12.31,4a7.37,7.37,0,0,1,6.55-1.12c2.2.7,3.64,2.51,3.36,4.25,3-2.3,8.87-1.94,11.28.68a2.81,2.81,0,0,1,.54,3.59c-1.15,1.55-4,1.84-6.38,1.93-11.7.43-21.6.87-33.06.6-3.09-.07-10.79,0-10.77-3.47,0-3.26,4.94-4.26,7.69-2.89C1475.25,147.85,1478.37,144.61,1483.21,143.75Z"
              fill="url(#to-cloud-white)"
              transform="translate(-457.8 89.8) scale(1.232 1.378)"
            />
          </g>
          <g id="to-distant-blocks">
            <title>Distant skyline</title>
            <path
              d="M26 719H56V674H80V668H85V675H88V702H98V688H117V799H26Z"
              fill="url(#to-hazy-orange)"
            />
            <path
              d="M152 724H173V595H177V581H206V596H210V651H217V636H220V632H235V653H250V799H152Z"
              fill="url(#to-hazy-orange)"
            />
            <path
              d="M297 664H325V613H351V628H361V598H364V590H383V601H386V650H401V799H297Z"
              fill="url(#to-hazy-copper)"
            />
            <path
              d="M418 657H440V592H458V635H476V799H418Z"
              fill="url(#to-hazy-copper)"
            />
            <path
              d="M490 635H520V615H534V594H553V625H562V577H565V564H587V578H589V627H600V799H490Z"
              fill="url(#to-hazy-copper)"
            />
            <path
              d="M592 605H599V587H638V597H643V638H648V561H674V616H683V601H703V654H720V799H592Z"
              fill="url(#to-hazy-orange)"
            />
            <path
              d="M721 660H731V627H756V638H777V668H789V728H801V799H721Z"
              fill="url(#to-hazy-copper)"
            />
            <path
              d="M844 705H853V625H862V610H884V555H917V616H926V668H948V799H844Z"
              fill="url(#to-hazy-copper)"
            />
            <path
              d="M1009 619H1029V587H1059V656H1084V601H1112V641H1136V799H1009Z"
              fill="url(#to-hazy-orange)"
            />
            <path
              d="M1248 652H1274V605H1290V623H1314V664H1336V589H1353V568H1395V609H1413V548H1416V543H1435V548H1438V565H1462V635H1478V625H1483V609H1513V616H1518V625H1521V684H1544V700H1570V742H1578V746H1595V799H1248Z"
              fill="url(#to-hazy-copper)"
            />
          </g>
          <g id="to-city">
            <title>Toronto buildings</title>
            <g id="to-west-haze-tower">
              <title>Western office with open crown</title>
              <rect
                x="173"
                y="594"
                width="36"
                height="205"
                fill="url(#to-copper)"
              />
              <rect
                x="206"
                y="594"
                width="3"
                height="205"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="175.5"
                y="581"
                width="31"
                height="14"
                fill="url(#to-rear-copper)"
              />
              <rect x="179" y="585.4" width="21" height="5.7" fill="#ed9d65" />
              <use x="178" y="600" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="624.69" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="649.37" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="674.06" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="698.74" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="723.43" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="748.11" href="#to-west-haze-tower-windows-5" />
              <use x="178" y="772.8" href="#to-west-haze-tower-windows-5" />
            </g>
            <g id="to-west-small">
              <title>Small western office</title>
              <rect
                x="88.36"
                y="704"
                width="21.56"
                height="6"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="89.2"
                y="704"
                width="11.48"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="85"
                y="710"
                width="28"
                height="89"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="109.5"
                y="710"
                width="3.5"
                height="89"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
            </g>
            <g id="to-west-tall">
              <title>Tall western office</title>
              <rect
                x="124.68"
                y="631.7"
                width="26.18"
                height="12.5"
                fill="url(#to-masonry)"
              />
              <rect
                x="125.7"
                y="631.7"
                width="13.94"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="120.6"
                y="644.2"
                width="34"
                height="154.8"
                fill="url(#to-masonry)"
              />
              <rect
                x="151.1"
                y="644.2"
                width="3.5"
                height="154.8"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="124.6" y="648.7" href="#to-west-tall-windows-5" />
              <use x="124.6" y="661.79" href="#to-west-tall-windows-5" />
              <use x="124.6" y="674.89" href="#to-west-tall-windows-5" />
              <use x="124.6" y="687.98" href="#to-west-tall-windows-5" />
              <use x="124.6" y="701.08" href="#to-west-tall-windows-5" />
              <use x="124.6" y="714.17" href="#to-west-tall-windows-5" />
              <use x="124.6" y="727.27" href="#to-west-tall-windows-5" />
              <use x="124.6" y="740.36" href="#to-west-tall-windows-5" />
              <use x="124.6" y="753.46" href="#to-west-tall-windows-5" />
              <use x="124.6" y="766.55" href="#to-west-tall-windows-5" />
              <use x="124.6" y="779.64" href="#to-west-tall-windows-5" />
              <use x="124.6" y="792.74" href="#to-west-tall-windows-5" />
            </g>
            <g id="to-west-recessed">
              <title>Recessed western office</title>
              <rect
                x="162"
                y="722"
                width="35"
                height="77"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="193.5"
                y="722"
                width="3.5"
                height="77"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
            </g>
            <g id="to-west-roof-office">
              <title>Office with rectangular rooftop</title>
              <rect
                x="189.08"
                y="672"
                width="45.43"
                height="12"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="190.85"
                y="672"
                width="24.19"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="182"
                y="684"
                width="59"
                height="115"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="237.5"
                y="684"
                width="3.5"
                height="115"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="186" y="688.5" href="#to-west-roof-office-windows-5" />
              <use x="186" y="703.17" href="#to-west-roof-office-windows-5" />
              <use x="186" y="717.83" href="#to-west-roof-office-windows-5" />
              <use x="186" y="732.5" href="#to-west-roof-office-windows-5" />
              <use x="186" y="747.17" href="#to-west-roof-office-windows-5" />
              <use x="186" y="761.83" href="#to-west-roof-office-windows-5" />
              <use x="186" y="776.5" href="#to-west-roof-office-windows-5" />
              <use x="186" y="791.17" href="#to-west-roof-office-windows-5" />
            </g>
            <g id="to-tall-copper-slab">
              <title>Setback copper office</title>
              <rect
                x="395.4"
                y="559"
                width="37.8"
                height="240"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="429.2"
                y="559"
                width="4"
                height="240"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="399.2"
                y="547"
                width="33.7"
                height="12.5"
                fill="url(#to-rear-copper)"
              />
              <use x="400" y="565" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="584.69" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="604.38" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="624.07" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="643.76" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="663.45" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="683.15" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="702.84" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="722.53" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="742.22" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="761.91" href="#to-tall-copper-slab-windows-4" />
              <use x="400" y="781.6" href="#to-tall-copper-slab-windows-4" />
            </g>
            <g id="to-bank-row-west">
              <title>Western bank offices</title>
              <rect
                x="375"
                y="675"
                width="33"
                height="124"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="404.5"
                y="675"
                width="3.5"
                height="124"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
            </g>
            <g id="to-small-block-stadium">
              <title>Small block beside stadium</title>
              <rect
                x="441.52"
                y="670"
                width="16.17"
                height="4"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="442.15"
                y="670"
                width="8.61"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="439"
                y="674"
                width="21"
                height="125"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="456.5"
                y="674"
                width="3.5"
                height="125"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
            </g>
            <g id="to-arched-crown">
              <title>Office tower with arched crown</title>
              <rect
                x="464.8"
                y="563.2"
                width="51"
                height="235.8"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="512.3"
                y="563.2"
                width="3.5"
                height="235.8"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <path
                d="M465 563.5V551.5Q481 532.2 515.7 518.1V565H510V526.6Q487.4 536 470.3 553.4V564Z"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="471"
                y="555"
                width="4"
                height="9"
                fill="url(#to-copper)"
              />
              <rect
                x="478"
                y="550"
                width="5.5"
                height="14"
                fill="url(#to-copper)"
              />
              <rect
                x="487"
                y="553"
                width="7.1"
                height="11"
                fill="url(#to-copper)"
              />
              <rect
                x="497"
                y="545"
                width="6.9"
                height="19"
                fill="url(#to-copper)"
              />
              <use x="469.1" y="568" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="583.75" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="599.5" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="615.25" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="631" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="646.75" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="662.5" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="678.25" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="694" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="709.75" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="725.5" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="741.25" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="757" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="772.75" href="#to-arched-crown-windows-8" />
              <use x="469.1" y="788.5" href="#to-arched-crown-windows-8" />
              <use x="496.2" y="568" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="583.75" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="599.5" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="615.25" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="631" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="646.75" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="662.5" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="678.25" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="694" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="709.75" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="725.5" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="741.25" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="757" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="772.75" href="#to-arched-crown-windows-39" />
              <use x="496.2" y="788.5" href="#to-arched-crown-windows-39" />
            </g>
            <g id="to-short-stadium-office">
              <title>Low office above the stadium</title>
              <rect
                x="534.02"
                y="642"
                width="35.42"
                height="11"
                fill="url(#to-masonry)"
              />
              <rect
                x="535.4"
                y="642"
                width="18.86"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="528.5"
                y="653"
                width="46"
                height="146"
                fill="url(#to-masonry)"
              />
              <rect
                x="571"
                y="653"
                width="3.5"
                height="146"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use
                x="532.5"
                y="657.5"
                href="#to-short-stadium-office-windows-5"
              />
              <use
                x="532.5"
                y="679.76"
                href="#to-short-stadium-office-windows-5"
              />
              <use
                x="532.5"
                y="702.03"
                href="#to-short-stadium-office-windows-5"
              />
              <use
                x="532.5"
                y="724.29"
                href="#to-short-stadium-office-windows-5"
              />
              <use
                x="532.5"
                y="746.55"
                href="#to-short-stadium-office-windows-5"
              />
              <use
                x="532.5"
                y="768.82"
                href="#to-short-stadium-office-windows-5"
              />
              <use
                x="532.5"
                y="791.08"
                href="#to-short-stadium-office-windows-5"
              />
            </g>
            <g id="to-stadium-grid">
              <title>Office behind stadium dome</title>
              <rect
                x="587.4"
                y="598.3"
                width="34.65"
                height="15"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="588.75"
                y="598.3"
                width="18.45"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="582"
                y="613.3"
                width="45"
                height="185.7"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="623.5"
                y="613.3"
                width="3.5"
                height="185.7"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="586" y="617.8" href="#to-stadium-grid-windows-5" />
              <use x="586" y="633.6" href="#to-stadium-grid-windows-5" />
              <use x="586" y="649.39" href="#to-stadium-grid-windows-5" />
              <use x="586" y="665.19" href="#to-stadium-grid-windows-5" />
              <use x="586" y="680.98" href="#to-stadium-grid-windows-5" />
              <use x="586" y="696.78" href="#to-stadium-grid-windows-5" />
              <use x="586" y="712.57" href="#to-stadium-grid-windows-5" />
              <use x="586" y="728.37" href="#to-stadium-grid-windows-5" />
              <use x="586" y="744.16" href="#to-stadium-grid-windows-5" />
              <use x="586" y="759.96" href="#to-stadium-grid-windows-5" />
              <use x="586" y="775.75" href="#to-stadium-grid-windows-5" />
              <use x="586" y="791.55" href="#to-stadium-grid-windows-5" />
            </g>
            <g id="to-slim-stadium-office">
              <title>Narrow stadium office</title>
              <rect
                x="646.4"
                y="658"
                width="15.4"
                height="10"
                fill="url(#to-masonry)"
              />
              <rect x="647" y="658" width="8.2" height="1.2" fill="#ebac79" />
              <rect
                x="644"
                y="668"
                width="20"
                height="131"
                fill="url(#to-masonry)"
              />
              <rect
                x="660.5"
                y="668"
                width="3.5"
                height="131"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
            </g>
            <g id="to-west-of-tower">
              <title>Setback office west of the tower</title>
              <rect
                x="662"
                y="644"
                width="38.8"
                height="155"
                fill="url(#to-masonry)"
              />
              <rect
                x="697.3"
                y="644"
                width="3.5"
                height="155"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="666" y="648.5" href="#to-west-of-tower-windows-3" />
              <use x="666" y="668.95" href="#to-west-of-tower-windows-3" />
              <use x="666" y="689.41" href="#to-west-of-tower-windows-3" />
              <use x="666" y="709.86" href="#to-west-of-tower-windows-3" />
              <use x="666" y="730.32" href="#to-west-of-tower-windows-3" />
              <use x="666" y="750.77" href="#to-west-of-tower-windows-3" />
              <use x="666" y="771.23" href="#to-west-of-tower-windows-3" />
              <use x="666" y="791.68" href="#to-west-of-tower-windows-3" />
              <rect
                x="664"
                y="634.6"
                width="35"
                height="8.6"
                fill="url(#to-pale-stone)"
              />
              <rect x="664" y="634.6" width="35" height="1" fill="#d58a58" />
              <rect
                x="672.8"
                y="633"
                width="16.3"
                height="2.1"
                fill="url(#to-dark-brick)"
              />
            </g>
            <g id="to-open-roof-tower">
              <title>Office with open rooftop frame</title>
              <rect
                x="703.6"
                y="574"
                width="39.3"
                height="225"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="739.4"
                y="574"
                width="3.5"
                height="225"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="707.6" y="578.5" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="593.71" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="608.91" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="624.12" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="639.33" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="654.54" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="669.74" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="684.95" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="700.16" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="715.37" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="730.57" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="745.78" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="760.99" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="776.2" href="#to-open-roof-tower-windows-3" />
              <use x="707.6" y="791.4" href="#to-open-roof-tower-windows-3" />
              <rect
                x="709"
                y="561"
                width="27.5"
                height="13"
                fill="url(#to-masonry)"
              />
              <rect
                x="712.1"
                y="565"
                width="21.2"
                height="7.7"
                fill="#e8945b"
              />
            </g>
            <g id="to-narrow-frame">
              <title>Narrow framed office</title>
              <rect
                x="749.5"
                y="612"
                width="29.3"
                height="187"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="775.3"
                y="612"
                width="3.5"
                height="187"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="753"
                y="601.5"
                width="21.4"
                height="10.5"
                fill="url(#to-rear-copper)"
              />
              <rect x="756" y="605" width="15.3" height="5.4" fill="#eda069" />
            </g>
            <g id="to-west-base-office">
              <title>Office at the tower base</title>
              <rect
                x="748.608"
                y="695"
                width="29.568"
                height="11"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="749.76"
                y="695"
                width="15.744"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="744"
                y="706"
                width="38.4"
                height="93"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="778.9"
                y="706"
                width="3.5"
                height="93"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="748" y="710.5" href="#to-west-base-office-windows-5" />
              <use x="748" y="723.94" href="#to-west-base-office-windows-5" />
              <use x="748" y="737.39" href="#to-west-base-office-windows-5" />
              <use x="748" y="750.83" href="#to-west-base-office-windows-5" />
              <use x="748" y="764.28" href="#to-west-base-office-windows-5" />
              <use x="748" y="777.72" href="#to-west-base-office-windows-5" />
              <use x="748" y="791.17" href="#to-west-base-office-windows-5" />
            </g>
            <g id="to-west-lantern">
              <title>Western tower with lantern roof</title>
              <rect
                x="242.5"
                y="585.5"
                width="60.7"
                height="213.5"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="299.7"
                y="585.5"
                width="3.5"
                height="213.5"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="248.7"
                y="573.5"
                width="48.4"
                height="12"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="248.7"
                y="573.5"
                width="48.4"
                height="1"
                fill="#d58a58"
              />
              <rect
                x="252.4"
                y="577.4"
                width="37"
                height="7.8"
                fill="#e89b64"
              />
              <rect
                x="289.4"
                y="577"
                width="4.1"
                height="8.5"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="250.7"
                y="569.4"
                width="45"
                height="4.3"
                fill="url(#to-dark-brick)"
              />
              <rect x="250.7" y="569.4" width="45" height="1" fill="#d58a58" />
              <rect
                x="258.4"
                y="566.8"
                width="30.1"
                height="4.1"
                fill="url(#to-side-shadow)"
              />
              <use x="246.4" y="592" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="611.42" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="630.84" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="650.27" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="669.69" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="689.11" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="708.53" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="727.96" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="747.38" href="#to-west-lantern-windows-10" />
              <use x="246.4" y="766.8" href="#to-west-lantern-windows-10" />
              <rect x="275" y="588" width="2" height="186" fill="#793c2a" />
              <rect
                x="238.7"
                y="777.1"
                width="69"
                height="21.9"
                fill="url(#to-masonry)"
              />
              <rect
                x="244"
                y="784.1"
                width="13"
                height="10"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="251.15"
                y="784.1"
                width="1.5"
                height="10"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="264"
                y="784.1"
                width="17"
                height="10"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="273.35"
                y="784.1"
                width="1.5"
                height="10"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="288"
                y="784.1"
                width="13"
                height="10"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="295.15"
                y="784.1"
                width="1.5"
                height="10"
                fill="url(#to-dark-brick)"
              />
            </g>
            <g id="to-stacked-west-office">
              <title>Stepped tower beside the stadium</title>
              <rect
                x="313.1"
                y="664.3"
                width="67.8"
                height="134.7"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="377.4"
                y="664.3"
                width="3.5"
                height="134.7"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="316"
                y="654"
                width="59.7"
                height="10.5"
                fill="url(#to-masonry)"
              />
              <rect
                x="326.2"
                y="641.7"
                width="54.7"
                height="13"
                fill="url(#to-masonry)"
              />
              <rect
                x="333.4"
                y="629.9"
                width="47.4"
                height="12"
                fill="url(#to-side-shadow)"
              />
              <rect
                x="334.4"
                y="631.5"
                width="16.9"
                height="8.4"
                fill="url(#to-copper)"
              />
              <rect
                x="331"
                y="646.3"
                width="8"
                height="2.9"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="357"
                y="646.3"
                width="8"
                height="2.9"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="334.1"
                y="654"
                width="34.8"
                height="7.8"
                fill="url(#to-peach-glass)"
              />
              <use
                x="333.4"
                y="667.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="683.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="699.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="715.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="731.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="747.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="763.3"
                href="#to-stacked-west-office-windows-12"
              />
              <use
                x="333.4"
                y="779.3"
                href="#to-stacked-west-office-windows-12"
              />
            </g>
            <g id="to-three-aerials">
              <title>Three-aerial tower with diagonal bracing</title>
              <rect
                x="1164.3"
                y="365"
                width="2.4"
                height="74"
                fill="url(#to-dark-brick)"
                rx="1.1"
              />
              <rect
                x="1176.1"
                y="375.2"
                width="2.4"
                height="63.8"
                fill="url(#to-dark-brick)"
                rx="1.1"
              />
              <rect
                x="1190.2"
                y="342.8"
                width="2.4"
                height="96.2"
                fill="url(#to-dark-brick)"
                rx="1.1"
              />
              <rect
                x="1158"
                y="435"
                width="44.4"
                height="4.3"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1144.5"
                y="439.7"
                width="73.9"
                height="359.3"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1215.4"
                y="439.7"
                width="3"
                height="359.3"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1153.8"
                y="439"
                width="56.3"
                height="359.6"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1154.9"
                y="440.5"
                width="53.2"
                height="9.2"
                fill="#ffbd80"
              />
              <circle cx="1160.6" cy="444.3" r="2.45" fill="#bb5737" />
              <circle cx="1160.6" cy="444.3" r="1.1" fill="#ffd196" />
              <circle cx="1203.7" cy="444.3" r="2.45" fill="#bb5737" />
              <circle cx="1203.7" cy="444.3" r="1.1" fill="#ffd196" />
              <use x="1155.3" y="451.2" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="463.05" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="474.89" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="486.74" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="498.59" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="510.43" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="522.28" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="534.12" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="545.97" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="557.82" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="569.66" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="581.51" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="593.36" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="605.2" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="617.05" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="628.9" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="640.74" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="652.59" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="664.44" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="676.28" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="688.13" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="699.98" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="711.82" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="723.67" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="735.51" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="747.36" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="759.21" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="771.05" href="#to-three-aerials-windows-13" />
              <use x="1155.3" y="782.9" href="#to-three-aerials-windows-13" />
              <path
                d="M1156.2 451.2L1181.9 504.2L1206.8 451.2"
                fill="none"
                stroke="#e99560"
                strokeWidth="1.18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".65"
              />
              <path
                d="M1156.2 506.2L1181.9 559.2L1206.8 506.2"
                fill="none"
                stroke="#e99560"
                strokeWidth="1.18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".65"
              />
              <path
                d="M1156.2 561.2L1181.9 614.2L1206.8 561.2"
                fill="none"
                stroke="#e99560"
                strokeWidth="1.18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".65"
              />
              <path
                d="M1156.2 616.2L1181.9 669.2L1206.8 616.2"
                fill="none"
                stroke="#e99560"
                strokeWidth="1.18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".65"
              />
              <path
                d="M1156.2 671.2L1181.9 724.2L1206.8 671.2"
                fill="none"
                stroke="#e99560"
                strokeWidth="1.18"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity=".65"
              />
              <rect
                x="1152.6"
                y="442"
                width="1.5"
                height="351"
                fill="#e79a69"
              />
            </g>
            <g id="to-east-shadow-tower">
              <title>Dark office tower behind the curved façade</title>
              <rect
                x="1220.1"
                y="519.6"
                width="50"
                height="279.4"
                fill="url(#to-side-shadow)"
              />
              <rect
                x="1267.1"
                y="519.6"
                width="3"
                height="279.4"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1224.1"
                y="508.2"
                width="17.5"
                height="12"
                fill="url(#to-masonry)"
              />
              <rect
                x="1239.7"
                y="506.1"
                width="30.4"
                height="14.6"
                fill="url(#to-dark-brick)"
              />
            </g>
            <g id="to-copper-crown">
              <title>Tiered copper-crown skyscraper</title>
              <rect
                x="1285.4"
                y="529.1"
                width="43.8"
                height="269.9"
                fill="url(#to-masonry)"
              />
              <rect
                x="1325.7"
                y="529.1"
                width="3.5"
                height="269.9"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1293.6"
                y="516.7"
                width="27.5"
                height="12.8"
                fill="url(#to-masonry)"
              />
              <rect
                x="1295.2"
                y="504"
                width="22"
                height="13"
                fill="url(#to-masonry)"
              />
              <rect
                x="1302"
                y="500.4"
                width="9.6"
                height="4.2"
                fill="url(#to-copper)"
              />
              <rect
                x="1298.1"
                y="504"
                width="2.2"
                height="24.8"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1304.2"
                y="504"
                width="1.6"
                height="24.8"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1311.8"
                y="504"
                width="2.1"
                height="24.8"
                fill="url(#to-pale-stone)"
              />
              <use x="1289.2" y="534" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="549.03" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="564.05" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="579.08" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="594.11" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="609.13" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="624.16" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="639.19" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="654.21" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="669.24" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="684.26" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="699.29" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="714.32" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="729.34" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="744.37" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="759.4" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="774.42" href="#to-copper-crown-windows-9" />
              <use x="1289.2" y="789.45" href="#to-copper-crown-windows-9" />
              <rect
                x="1294.2"
                y="529.3"
                width="1.5"
                height="269.2"
                fill="#d88754"
              />
              <rect
                x="1303.9"
                y="529.3"
                width="1.5"
                height="269.2"
                fill="#d88754"
              />
              <rect
                x="1312.3"
                y="529.3"
                width="1.5"
                height="269.2"
                fill="#d88754"
              />
            </g>
            <g id="to-wedge-crown">
              <title>Tower with sloping roof and sunlit rim</title>
              <rect
                x="1054.5"
                y="511.1"
                width="45.8"
                height="287.9"
                fill="url(#to-masonry)"
              />
              <rect
                x="1096.8"
                y="511.1"
                width="3.5"
                height="287.9"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <path
                d="M1062.6 514V477.1Q1085.2 491.8 1100.4 510.1V516Z"
                fill="url(#to-pale-stone)"
              />
              <path
                d="M1066.2 514.1V483.1Q1084 495 1097.3 510.6V515Z"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1063.1"
                y="511"
                width="2.2"
                height="288"
                fill="url(#to-pale-stone)"
              />
              <use x="1068.6" y="517.9" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="530.6" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="543.31" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="556.01" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="568.72" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="581.42" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="594.13" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="606.83" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="619.54" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="632.24" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="644.95" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="657.65" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="670.36" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="683.06" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="695.77" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="708.47" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="721.18" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="733.88" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="746.59" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="759.29" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="772" href="#to-wedge-crown-windows-6" />
              <use x="1068.6" y="784.7" href="#to-wedge-crown-windows-6" />
              <use x="1056.5" y="516.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="529.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="543.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="556.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="570.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="583.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="597.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="610.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="624.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="637.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="651.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="664.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="678.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="691.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="705.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="718.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="732.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="745.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="759.3" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="772.8" href="#to-wedge-crown-windows-53" />
              <use x="1056.5" y="786.3" href="#to-wedge-crown-windows-53" />
            </g>
            <g id="to-horizontal-band-office">
              <title>Wide office with horizontal window bands</title>
              <rect
                x="950.8"
                y="537"
                width="58.8"
                height="262"
                fill="url(#to-masonry)"
              />
              <rect
                x="1006.1"
                y="537"
                width="3.5"
                height="262"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="958.9"
                y="522.4"
                width="43.9"
                height="14.7"
                fill="url(#to-dark-brick)"
              />
              <use
                x="954"
                y="541.2"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="566.12"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="591.03"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="615.95"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="640.86"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="665.78"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="690.69"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="715.61"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="740.52"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="765.44"
                href="#to-horizontal-band-office-windows-6"
              />
              <use
                x="954"
                y="790.35"
                href="#to-horizontal-band-office-windows-6"
              />
            </g>
            <g id="to-pale-roof">
              <title>Office with illuminated sloping cap</title>
              <rect
                x="906.1"
                y="585"
                width="50.2"
                height="214"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="952.8"
                y="585"
                width="3.5"
                height="214"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <path
                d="M906.1 585Q930.1 572.5 956.3 567.7V585Z"
                fill="url(#to-pale-stone)"
              />
              <use x="911.1" y="590.7" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="606.99" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="623.28" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="639.58" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="655.87" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="672.16" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="688.45" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="704.74" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="721.03" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="737.33" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="753.62" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="769.91" href="#to-pale-roof-windows-4" />
              <use x="911.1" y="786.2" href="#to-pale-roof-windows-4" />
            </g>
            <g id="to-cn-east-midrise">
              <title>Narrow mid-rise east of CN Tower</title>
              <rect
                x="866.672"
                y="642"
                width="27.412"
                height="8"
                fill="url(#to-masonry)"
              />
              <rect
                x="867.74"
                y="642"
                width="14.596"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="862.4"
                y="650"
                width="35.6"
                height="149"
                fill="url(#to-masonry)"
              />
              <rect
                x="894.5"
                y="650"
                width="3.5"
                height="149"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="866.4" y="654.5" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="671.81" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="689.12" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="706.42" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="723.73" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="741.04" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="758.35" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="775.65" href="#to-cn-east-midrise-windows-5" />
              <use x="866.4" y="792.96" href="#to-cn-east-midrise-windows-5" />
            </g>
            <g id="to-grid-tower">
              <title>Grid-windowed office west of the curved tower</title>
              <rect
                x="1111.8"
                y="585.2"
                width="50.5"
                height="213.8"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1158.8"
                y="585.2"
                width="3.5"
                height="213.8"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1114.7"
                y="569.2"
                width="40.7"
                height="15.9"
                fill="url(#to-dark-brick)"
              />
              <use x="1115.3" y="590.3" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="606.84" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="623.38" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="639.91" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="656.45" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="672.99" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="689.52" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="706.06" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="722.6" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="739.14" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="755.67" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="772.21" href="#to-grid-tower-windows-4" />
              <use x="1115.3" y="788.75" href="#to-grid-tower-windows-4" />
            </g>
            <g id="to-curved-glass-tower">
              <title>Curved glass tower</title>
              <path
                d="M1176.8 799V685Q1176.8 632 1190.7 605.6Q1211.6 565.7 1250.6 557.3V799Z"
                fill="#f5ab72"
              />
              <path
                d="M1182.6 799V686.1Q1182.6 636.1 1195 607.1Q1212.6 571.4 1250.6 559.1V799Z"
                fill="url(#to-masonry)"
              />
              <g clipPath="url(#to-curved-wall)">
                <rect
                  x="1180.1"
                  y="590.8"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-amber-glass)"
                />
                <rect
                  x="1180.1"
                  y="608.04"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-peach-glass)"
                />
                <rect
                  x="1180.1"
                  y="625.28"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-amber-glass)"
                />
                <rect
                  x="1180.1"
                  y="642.52"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-peach-glass)"
                />
                <rect
                  x="1180.1"
                  y="659.76"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-amber-glass)"
                />
                <rect
                  x="1180.1"
                  y="677"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-peach-glass)"
                />
                <rect
                  x="1180.1"
                  y="694.24"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-amber-glass)"
                />
                <rect
                  x="1180.1"
                  y="711.48"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-peach-glass)"
                />
                <rect
                  x="1180.1"
                  y="728.72"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-amber-glass)"
                />
                <rect
                  x="1180.1"
                  y="745.96"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-peach-glass)"
                />
                <rect
                  x="1180.1"
                  y="763.2"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-amber-glass)"
                />
                <rect
                  x="1180.1"
                  y="780.44"
                  width="68.7"
                  height="3.3"
                  fill="url(#to-peach-glass)"
                />
              </g>
              <rect
                x="1221.2"
                y="575.4"
                width="2.1"
                height="223.6"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1234"
                y="783.1"
                width="13.5"
                height="15.8"
                fill="url(#to-peach-glass)"
              />
            </g>
            <g id="to-peach-banded-office">
              <title>Peach-banded office</title>
              <rect
                x="970.2"
                y="621.4"
                width="69.7"
                height="177.6"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1036.4"
                y="621.4"
                width="3.5"
                height="177.6"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="974.3"
                y="616"
                width="54.5"
                height="6.9"
                fill="url(#to-masonry)"
              />
              <rect
                x="982.5"
                y="610.5"
                width="17"
                height="6"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="971.6"
                y="622"
                width="52.7"
                height="176.9"
                fill="url(#to-pale-stone)"
              />
              <use x="974.1" y="635" href="#to-peach-banded-office-windows-6" />
              <use
                x="974.1"
                y="659.25"
                href="#to-peach-banded-office-windows-6"
              />
              <use
                x="974.1"
                y="683.5"
                href="#to-peach-banded-office-windows-6"
              />
              <use
                x="974.1"
                y="707.75"
                href="#to-peach-banded-office-windows-6"
              />
              <use x="974.1" y="732" href="#to-peach-banded-office-windows-6" />
              <use
                x="974.1"
                y="756.25"
                href="#to-peach-banded-office-windows-6"
              />
              <use
                x="974.1"
                y="780.5"
                href="#to-peach-banded-office-windows-6"
              />
              <rect
                x="998.5"
                y="623"
                width="1.4"
                height="174.1"
                fill="#cb784d"
              />
            </g>
            <g id="to-front-centre-west">
              <title>Small setback office near Rogers Centre</title>
              <rect
                x="941.2"
                y="664"
                width="36.575"
                height="8"
                fill="url(#to-masonry)"
              />
              <rect
                x="942.625"
                y="664"
                width="19.475"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="935.5"
                y="672"
                width="47.5"
                height="127"
                fill="url(#to-masonry)"
              />
              <rect
                x="979.5"
                y="672"
                width="3.5"
                height="127"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use x="939.5" y="676.5" href="#to-front-centre-west-windows-5" />
              <use
                x="939.5"
                y="699.27"
                href="#to-front-centre-west-windows-5"
              />
              <use
                x="939.5"
                y="722.05"
                href="#to-front-centre-west-windows-5"
              />
              <use
                x="939.5"
                y="744.82"
                href="#to-front-centre-west-windows-5"
              />
              <use
                x="939.5"
                y="767.59"
                href="#to-front-centre-west-windows-5"
              />
              <use
                x="939.5"
                y="790.37"
                href="#to-front-centre-west-windows-5"
              />
            </g>
            <g id="to-narrow-pair">
              <title>Paired window bays of a narrow office</title>
              <rect
                x="1040.1"
                y="659"
                width="51.7"
                height="140"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1088.3"
                y="659"
                width="3.5"
                height="140"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1058"
                y="647.5"
                width="32"
                height="12"
                fill="url(#to-dark-brick)"
              />
              <use x="1045.3" y="666" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="679.93" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="693.87" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="707.8" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="721.73" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="735.67" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="749.6" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="763.53" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="777.47" href="#to-narrow-pair-windows-4" />
              <use x="1045.3" y="791.4" href="#to-narrow-pair-windows-4" />
              <use x="1068.1" y="663.6" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="677.43" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="691.26" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="705.08" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="718.91" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="732.74" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="746.57" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="760.39" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="774.22" href="#to-narrow-pair-windows-24" />
              <use x="1068.1" y="788.05" href="#to-narrow-pair-windows-24" />
            </g>
            <g id="to-stepped-front-office">
              <title>Stepped foreground office</title>
              <rect
                x="1096.6"
                y="697"
                width="64.6"
                height="102"
                fill="url(#to-masonry)"
              />
              <rect
                x="1157.7"
                y="697"
                width="3.5"
                height="102"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1104.3"
                y="687"
                width="50.2"
                height="10"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1110.9"
                y="681.1"
                width="37.8"
                height="6.4"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1119.3"
                y="678.5"
                width="18.6"
                height="4.4"
                fill="url(#to-copper)"
              />
              <rect
                x="1096.6"
                y="696.3"
                width="14.4"
                height="102.7"
                fill="url(#to-pale-stone)"
              />
              <use
                x="1099.1"
                y="701"
                href="#to-stepped-front-office-windows-7"
              />
              <use
                x="1099.1"
                y="717.65"
                href="#to-stepped-front-office-windows-7"
              />
              <use
                x="1099.1"
                y="734.3"
                href="#to-stepped-front-office-windows-7"
              />
              <use
                x="1099.1"
                y="750.95"
                href="#to-stepped-front-office-windows-7"
              />
              <use
                x="1099.1"
                y="767.6"
                href="#to-stepped-front-office-windows-7"
              />
              <use
                x="1099.1"
                y="784.25"
                href="#to-stepped-front-office-windows-7"
              />
              <use
                x="1113.5"
                y="701"
                href="#to-stepped-front-office-windows-17"
              />
              <use
                x="1113.5"
                y="719.36"
                href="#to-stepped-front-office-windows-17"
              />
              <use
                x="1113.5"
                y="737.72"
                href="#to-stepped-front-office-windows-17"
              />
              <use
                x="1113.5"
                y="756.08"
                href="#to-stepped-front-office-windows-17"
              />
              <use
                x="1113.5"
                y="774.44"
                href="#to-stepped-front-office-windows-17"
              />
              <use
                x="1113.5"
                y="792.8"
                href="#to-stepped-front-office-windows-17"
              />
            </g>
            <g id="to-slender-foreground">
              <title>Slender pale foreground office</title>
              <rect
                x="1258.4"
                y="702.6"
                width="38.8"
                height="96.4"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1293.7"
                y="702.6"
                width="3.5"
                height="96.4"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use
                x="1262.4"
                y="707.1"
                href="#to-slender-foreground-windows-3"
              />
              <use
                x="1262.4"
                y="721.16"
                href="#to-slender-foreground-windows-3"
              />
              <use
                x="1262.4"
                y="735.22"
                href="#to-slender-foreground-windows-3"
              />
              <use
                x="1262.4"
                y="749.28"
                href="#to-slender-foreground-windows-3"
              />
              <use
                x="1262.4"
                y="763.35"
                href="#to-slender-foreground-windows-3"
              />
              <use
                x="1262.4"
                y="777.41"
                href="#to-slender-foreground-windows-3"
              />
              <use
                x="1262.4"
                y="791.47"
                href="#to-slender-foreground-windows-3"
              />
              <rect
                x="1263.1"
                y="693.5"
                width="18.3"
                height="9.7"
                fill="url(#to-pale-stone)"
              />
            </g>
            <g id="to-dark-eastern-office">
              <title>Dark eastern office with rooftop setback</title>
              <rect
                x="1313.372"
                y="649"
                width="35.112"
                height="11"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1314.74"
                y="649"
                width="18.696"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="1307.9"
                y="660"
                width="45.6"
                height="139"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1350"
                y="660"
                width="3.5"
                height="139"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <use
                x="1311.9"
                y="664.5"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="682.37"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="700.23"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="718.1"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="735.97"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="753.83"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="771.7"
                href="#to-dark-eastern-office-windows-5"
              />
              <use
                x="1311.9"
                y="789.57"
                href="#to-dark-eastern-office-windows-5"
              />
            </g>
            <g id="to-east-lantern">
              <title>Tall eastern tower with split window bays</title>
              <rect
                x="1354.4"
                y="599.6"
                width="57.9"
                height="199.4"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1408.8"
                y="599.6"
                width="3.5"
                height="199.4"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1359"
                y="584.3"
                width="46.4"
                height="15.4"
                fill="url(#to-pale-stone)"
              />
              <rect x="1359" y="584.3" width="46.4" height="1" fill="#d58a58" />
              <rect
                x="1365.2"
                y="580.8"
                width="34.5"
                height="6.5"
                fill="url(#to-dark-brick)"
              />
              <rect
                x="1361.3"
                y="589.4"
                width="5"
                height="10.3"
                fill="url(#to-side-shadow)"
              />
              <use x="1367.8" y="606.1" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="622.4" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="638.7" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="655" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="671.3" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="687.6" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="703.9" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="720.2" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="736.5" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="752.8" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="769.1" href="#to-east-lantern-windows-7" />
              <use x="1367.8" y="785.4" href="#to-east-lantern-windows-7" />
              <use x="1393.4" y="606.1" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="622.4" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="638.7" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="655" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="671.3" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="687.6" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="703.9" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="720.2" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="736.5" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="752.8" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="769.1" href="#to-east-lantern-windows-30" />
              <use x="1393.4" y="785.4" href="#to-east-lantern-windows-30" />
            </g>
            <g id="to-outer-east-office">
              <title>Wide eastern office with terrace</title>
              <rect
                x="1414.3"
                y="645.2"
                width="81.3"
                height="153.8"
                fill="url(#to-side-shadow)"
              />
              <rect
                x="1492.1"
                y="645.2"
                width="3.5"
                height="153.8"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1438.4"
                y="633.9"
                width="38"
                height="11.4"
                fill="url(#to-pale-stone)"
              />
              <rect
                x="1441.1"
                y="628.8"
                width="31.9"
                height="6.9"
                fill="url(#to-dark-brick)"
              />
              <use
                x="1434.2"
                y="654.4"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="671.65"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="688.9"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="706.15"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="723.4"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="740.65"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="757.9"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="775.15"
                href="#to-outer-east-office-windows-5"
              />
              <use
                x="1434.2"
                y="792.4"
                href="#to-outer-east-office-windows-5"
              />
              <rect
                x="1428.7"
                y="651.3"
                width="3.5"
                height="143.9"
                fill="#a65133"
              />
              <rect
                x="1459.8"
                y="650"
                width="3.1"
                height="149"
                fill="url(#to-dark-brick)"
              />
            </g>
            <g id="to-far-east-midrise">
              <title>Eastern mid-rise in haze</title>
              <rect
                x="1516.616"
                y="677"
                width="24.486"
                height="8"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="1517.57"
                y="677"
                width="13.038"
                height="1.2"
                fill="#ebac79"
              />
              <rect
                x="1512.8"
                y="685"
                width="31.8"
                height="114"
                fill="url(#to-rear-copper)"
              />
              <rect
                x="1541.1"
                y="685"
                width="3.5"
                height="114"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
            </g>
            <g id="to-west-low-rise">
              <title>Low west office</title>
              <rect
                x="104.3"
                y="763"
                width="61.1"
                height="36"
                fill="url(#to-masonry)"
              />
              <rect
                x="161.9"
                y="763"
                width="3.5"
                height="36"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="107.3"
                y="759.9"
                width="56.1"
                height="3.1"
                fill="url(#to-pale-stone)"
              />
              <use x="108.8" y="767" href="#to-west-low-rise-windows-4" />
              <use x="108.8" y="775.6" href="#to-west-low-rise-windows-4" />
              <use x="108.8" y="784.2" href="#to-west-low-rise-windows-4" />
              <rect
                x="118.964"
                y="755.9"
                width="27.495"
                height="4.2"
                fill="url(#to-pale-stone)"
              />
            </g>
            <g id="to-east-of-cn-low-rise">
              <title>Low offices along the tower base</title>
              <rect
                x="869.3"
                y="760.8"
                width="60"
                height="38.2"
                fill="url(#to-masonry)"
              />
              <rect
                x="925.8"
                y="760.8"
                width="3.5"
                height="38.2"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="872.3"
                y="757.7"
                width="55"
                height="3.1"
                fill="url(#to-pale-stone)"
              />
              <use
                x="873.8"
                y="764.8"
                href="#to-east-of-cn-low-rise-windows-4"
              />
              <use
                x="873.8"
                y="773.4"
                href="#to-east-of-cn-low-rise-windows-4"
              />
              <use x="873.8" y="782" href="#to-east-of-cn-low-rise-windows-4" />
              <use
                x="873.8"
                y="790.6"
                href="#to-east-of-cn-low-rise-windows-4"
              />
              <rect
                x="883.7"
                y="753.7"
                width="27"
                height="4.2"
                fill="url(#to-pale-stone)"
              />
            </g>
            <g id="to-centre-low-rise">
              <title>Ground-level offices</title>
              <rect
                x="1041.8"
                y="780"
                width="64.2"
                height="19"
                fill="url(#to-masonry)"
              />
              <rect
                x="1102.5"
                y="780"
                width="3.5"
                height="19"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1044.8"
                y="776.9"
                width="59.2"
                height="3.1"
                fill="url(#to-pale-stone)"
              />
              <use x="1046.3" y="784" href="#to-centre-low-rise-windows-4" />
            </g>
            <g id="to-east-low-rise">
              <title>Low east storefront</title>
              <rect
                x="1383.3"
                y="785"
                width="48.6"
                height="14"
                fill="url(#to-masonry)"
              />
              <rect
                x="1428.4"
                y="785"
                width="3.5"
                height="14"
                fill="url(#to-side-shadow)"
                opacity=".44"
              />
              <rect
                x="1386.3"
                y="781.9"
                width="43.6"
                height="3.1"
                fill="url(#to-pale-stone)"
              />
              <use x="1387.8" y="789" href="#to-east-low-rise-windows-4" />
            </g>
            <g id="to-rogers-centre">
              <title>Rogers Centre</title>
              <path
                d="M386.1 759.4C422.5 713.2 478.7 689.2 534.1 689.2C590.6 689.2 648.2 714.9 685.2 758.3L651.8 765.1H416.8Z"
                fill="url(#to-stadium-shell)"
              />
              <path
                d="M386.1 758.8C425.3 710.8 482.2 689.1 534.1 689.1C595.2 689.1 652.4 718.5 685.2 758.3L678.4 758.9C643.2 720.2 590.3 696.5 534 695.6C478.3 695.6 428.1 715.7 395.2 759.7Z"
                fill="url(#to-stadium-rim)"
              />
              <path
                d="M416.4 760.4C451.9 725.9 490.6 707.9 534.5 707.9C578.8 707.9 619.9 728 654.8 759.5L652 762.5H418.4Z"
                fill="#ffe0aa"
              />
              <path
                d="M421.2 757.2C452.3 727.6 493.6 709 534.6 709C578.6 709 618.8 729.1 650.7 757.7Z"
                fill="#713326"
              />
              <path
                d="M424.8 756.2C454.6 730 494.5 713 534.8 713C575.4 713 615 731.2 646.2 756.2Z"
                fill="url(#to-stadium-panels)"
              />
              <path
                d="M451.4 754.9Q465.8 731 492 720.2"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M476.5 754Q486.3 727.7 503.1 716.3"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M503.2 753.8Q508.6 729.4 517 714.7"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M530.1 753.8L532.3 713.5"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M562.9 754Q558.5 729.4 550.8 714.4"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M590.8 754Q582.3 729.8 567.6 717.4"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M620.4 755Q604.2 731.5 582.7 722.1"
                fill="none"
                stroke="#7e3425"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M378 756L391 753.7L418.9 757.9V769.1H651.7V757.9L681.6 753.6H696V799H378Z"
                fill="url(#to-dark-brick)"
              />
              <path
                d="M420.4 758.9Q535.7 748.7 651 758.4V769.8H420.4Z"
                fill="url(#to-pale-stone)"
              />
              <path
                d="M420.8 758.1Q536.1 748.7 650.9 758.1V760.1Q535.9 752.3 420.8 760.8Z"
                fill="#ffcd90"
              />
              <path
                d="M477 769.7V760.8Q531.7 756.6 585.3 760.7V769.7"
                fill="none"
                stroke="#a75435"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="377.8"
                y="770.3"
                width="318.3"
                height="4.1"
                fill="url(#to-masonry)"
              />
              <rect
                x="449.6"
                y="774.4"
                width="166.5"
                height="24.6"
                fill="url(#to-side-shadow)"
              />
              <rect
                x="393.5"
                y="780.5"
                width="12.7"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="393.5"
                y="790.1"
                width="12.7"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="408.2"
                y="780.5"
                width="10"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="408.2"
                y="790.1"
                width="10"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="420.5"
                y="780.5"
                width="12.1"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="420.5"
                y="790.1"
                width="12.1"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="434.8"
                y="780.5"
                width="12.7"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="434.8"
                y="790.1"
                width="12.7"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect x="477.2" y="780.5" width="9" height="7.5" fill="#953e2a" />
              <rect
                x="477.2"
                y="790.1"
                width="9"
                height="8.2"
                fill="url(#to-amber-glass)"
              />
              <rect
                x="489.9"
                y="780.5"
                width="15.8"
                height="7.5"
                fill="#953e2a"
              />
              <rect
                x="489.9"
                y="790.1"
                width="15.8"
                height="8.2"
                fill="url(#to-amber-glass)"
              />
              <rect
                x="508.5"
                y="780.5"
                width="16.6"
                height="7.5"
                fill="#953e2a"
              />
              <rect
                x="508.5"
                y="790.1"
                width="16.6"
                height="8.2"
                fill="url(#to-amber-glass)"
              />
              <rect
                x="528.1"
                y="780.5"
                width="17.4"
                height="7.5"
                fill="#953e2a"
              />
              <rect
                x="528.1"
                y="790.1"
                width="17.4"
                height="8.2"
                fill="url(#to-amber-glass)"
              />
              <rect
                x="548.4"
                y="780.5"
                width="17.6"
                height="7.5"
                fill="#953e2a"
              />
              <rect
                x="548.4"
                y="790.1"
                width="17.6"
                height="8.2"
                fill="url(#to-amber-glass)"
              />
              <rect
                x="569.4"
                y="780.5"
                width="14.2"
                height="7.5"
                fill="#953e2a"
              />
              <rect
                x="569.4"
                y="790.1"
                width="14.2"
                height="8.2"
                fill="url(#to-amber-glass)"
              />
              <rect
                x="618.2"
                y="780.5"
                width="11.8"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="618.2"
                y="790.1"
                width="11.8"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="632.3"
                y="780.5"
                width="13.3"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="632.3"
                y="790.1"
                width="13.3"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="648.4"
                y="780.5"
                width="12.7"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="648.4"
                y="790.1"
                width="12.7"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="663.4"
                y="780.5"
                width="13.4"
                height="7.5"
                fill="url(#to-peach-glass)"
              />
              <rect
                x="663.4"
                y="790.1"
                width="13.4"
                height="8.2"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="377.6"
                y="797.2"
                width="318.3"
                height="1.8"
                fill="#e59b67"
              />
            </g>
            <g id="to-cn-tower">
              <title>CN Tower</title>
              <path
                d="M788.3 799C795.4 721.1 803.6 569.2 810.7 415.1L831.2 415.1C836.6 570.4 843.7 718.4 851.8 799Z"
                fill="url(#to-cn-east)"
              />
              <path
                d="M788.3 799C795.7 718.8 803.7 568.5 810.7 415.1H819.7L815.3 799Z"
                fill="url(#to-cn-west)"
              />
              <path
                d="M809.2 799L816.1 417H824.6L830 799Z"
                fill="url(#to-cn-concrete)"
              />
              <path
                d="M813.8 799L818.6 417.1H822.2L824.6 799Z"
                fill="#9e3f2e"
              />
              <path d="M822.8 799L822.2 422H823.7L827.6 799Z" fill="#e88854" />
              <path d="M809.1 799L815.8 439.7L812 799Z" fill="#ffbe7b" />
              <ellipse
                cx="821.2"
                cy="416.7"
                rx="27.6"
                ry="5.55"
                fill="#6e291e"
              />
              <path
                d="M786.6 409.2Q787.1 400 821.1 399.5Q851.4 399.5 856 407.3L855.4 413.1Q853.4 417.3 848.4 418.9V416.2C844.4 410.4 799.2 409.9 794.5 416.3V418.3Q787.5 416.7 786.6 411.6Z"
                fill="url(#to-cn-deck)"
              />
              <path
                d="M788 408.6C797.2 399.1 847.8 399.1 854.7 407.8L854.6 410.3C844.8 402.1 798.5 402 788 410.9Z"
                fill="#ffe0ab"
              />
              <path
                d="M789.8 397.8Q799.2 391.3 821.1 391.2Q843.9 391.4 852.5 397.2V403.4Q840.4 397.9 821.1 398Q800.4 397.9 790.4 404Z"
                fill="#9b4028"
              />
              <path
                d="M784.9 382.9C786.9 375.7 802.8 372.4 821.1 372.5C840.4 372.5 855.5 376.8 857.5 382.6V397.5C845.4 391.9 797.4 391.5 785.3 398.8Z"
                fill="url(#to-cn-deck)"
              />
              <path
                d="M786.2 385C793.7 378.8 847.6 377.7 856.8 384.9V395.2C843.7 389.9 798.8 389.1 786.4 396.4Z"
                fill="url(#to-cn-window-band)"
              />
              <path d="M789.8 388.5l3.5 -.45v2.25l-3.5 .5Z" fill="#ffc277" />
              <path d="M795.5 387.3l4.4 -.45v2.25l-4.4 .5Z" fill="#ffc277" />
              <path d="M803 386l4.9 -.45v2.25l-4.9 .5Z" fill="#ffc277" />
              <path d="M834.4 385.7l3.4 -.45v2.25l-3.4 .5Z" fill="#ffc277" />
              <path d="M846.4 387.1l4.7 -.45v2.25l-4.7 .5Z" fill="#ffc277" />
              <path
                d="M785.5 397.7Q817.9 385.9 857.3 396.3V399.1Q818.4 390 785.8 400.9Z"
                fill="#ffcc95"
              />
              <path
                d="M790.4 377.2Q803.6 369.3 821.2 369.6Q841.3 369.6 851.5 375.2V378.8Q823.9 371.9 790.4 381.1Z"
                fill="#903923"
              />
              <path
                d="M795.6 364.2Q797.5 357.7 821.2 357.5Q844.9 357.6 847.8 362.6V371.5Q825.1 365 795.6 372.4Z"
                fill="url(#to-cn-deck)"
              />
              <path
                d="M796 370.7Q822.1 363.5 847.8 369.7V372Q823.1 366.2 796 373Z"
                fill="#8b3721"
              />
              <path
                d="M809.3 358.5V345Q820.7 341.7 833.5 345.1V358.5Q821.1 355.8 809.3 358.5Z"
                fill="url(#to-cn-east)"
              />
              <rect
                x="813.1"
                y="347.5"
                width="4.9"
                height="8.9"
                fill="url(#to-copper)"
              />
              <rect
                x="826.3"
                y="347.1"
                width="2.9"
                height="5.2"
                fill="url(#to-copper-glass)"
              />
              <path d="M813.8 344.8V282H828.6V344.8Z" fill="url(#to-cn-east)" />
              <rect
                x="816"
                y="282.2"
                width="3.5"
                height="61.5"
                fill="url(#to-copper-glass)"
              />
              <rect
                x="820.5"
                y="282"
                width="2.5"
                height="61.8"
                fill="url(#to-masonry)"
              />
              <ellipse
                cx="821.2"
                cy="280.5"
                rx="11.6"
                ry="3.6"
                fill="url(#to-dark-brick)"
              />
              <path
                d="M809.5 279Q810.1 274.7 816 272.2L816.8 224.4H824.8L824.9 271.3Q831.4 274.3 832.9 278.6Q821.6 274.9 809.5 279Z"
                fill="url(#to-cn-deck)"
              />
              <path
                d="M817.6 224.6L818.1 201H823.9L824.4 224.6Z"
                fill="url(#to-cn-deck)"
              />
              <path
                d="M818.6 201.1L819.7 177.4H822.8L823.2 201.2Z"
                fill="#ffc58b"
              />
              <rect
                x="819.45"
                y="158.4"
                width="3.65"
                height="19.7"
                fill="#9a3828"
                rx="1.3"
              />
              <path
                d="M817.7 202.3Q820.2 197.5 823.8 200.9L824.3 204.5Q821 202.9 817.5 205Z"
                fill="url(#to-cn-east)"
              />
              <path
                d="M816.1 224.6Q820.1 220.3 825 223.8L825.7 227Q821.2 225.2 815.9 227.5Z"
                fill="url(#to-cn-east)"
              />
            </g>
          </g>
          <g id="to-waterfront-park">
            <title>Waterfront trees and seawall</title>
            <rect
              x="46.65"
              y="778.79"
              width="1.9"
              height="20.21"
              fill="#682f23"
            />
            <path
              d="M47.6 758.7C50.988 758.7 55.300000000000004 771.3280000000001 55.300000000000004 778.216Q55.300000000000004 787.4000000000001 47.6 787.4000000000001Q39.9 787.4000000000001 39.9 778.216C39.9 771.041 44.674 758.7 47.6 758.7Z"
              fill="url(#to-tree-crowns)"
            />
            <rect
              x="65.75"
              y="772.48"
              width="1.9"
              height="26.52"
              fill="#682f23"
            />
            <path
              d="M66.7 747.7C70.726 747.7 75.85000000000001 763.2760000000001 75.85000000000001 771.772Q75.85000000000001 783.1 66.7 783.1Q57.550000000000004 783.1 57.550000000000004 771.772C57.550000000000004 762.922 63.223 747.7 66.7 747.7Z"
              fill="url(#to-tree-crowns)"
            />
            <rect
              x="1552.85"
              y="775.46"
              width="1.9"
              height="23.54"
              fill="#682f23"
            />
            <path
              d="M1553.8 751.8C1557.716 751.8 1562.7 766.6719999999999 1562.7 774.784Q1562.7 785.5999999999999 1553.8 785.5999999999999Q1544.8999999999999 785.5999999999999 1544.8999999999999 774.784C1544.8999999999999 766.334 1550.418 751.8 1553.8 751.8Z"
              fill="url(#to-tree-crowns)"
            />
            <rect
              x="1573.15"
              y="778.47"
              width="1.9"
              height="20.53"
              fill="#682f23"
            />
            <path
              d="M1574.1 757.4C1577.7079999999999 757.4 1582.3 770.644 1582.3 777.8679999999999Q1582.3 787.5 1574.1 787.5Q1565.8999999999999 787.5 1565.8999999999999 777.8679999999999C1565.8999999999999 770.343 1570.984 757.4 1574.1 757.4Z"
              fill="url(#to-tree-crowns)"
            />
            <path
              d="M80 799Q81.2 790.3 85.52 791.95Q87.68 779.95 91.04 784Q94.64 784 95.6 791.95Q99.44 788.95 100.16 795.1Q103.52 794.2 104 799Z"
              fill="url(#to-dark-brick)"
            />
            <path
              d="M167 799Q167.95 793.2 171.37 794.3Q173.08 786.3 175.74 789Q178.59 789 179.35 794.3Q182.39 792.3 182.96 796.4Q185.62 795.8 186 799Z"
              fill="url(#to-dark-brick)"
            />
            <path
              d="M188 799Q189.95 792.04 196.97 793.36Q200.48 783.76 205.94 787Q211.79 787 213.35 793.36Q219.59 790.96 220.76 795.88Q226.22 795.16 227 799Z"
              fill="url(#to-dark-brick)"
            />
            <path
              d="M702 799Q703.8 793.2 710.28 794.3Q713.52 786.3 718.56 789Q723.96 789 725.4 794.3Q731.16 792.3 732.24 796.4Q737.28 795.8 738 799Z"
              fill="url(#to-dark-brick)"
            />
            <path
              d="M1175 799Q1176.85 792.04 1183.51 793.36Q1186.84 783.76 1192.02 787Q1197.57 787 1199.05 793.36Q1204.97 790.96 1206.08 795.88Q1211.26 795.16 1212 799Z"
              fill="url(#to-dark-brick)"
            />
            <path
              d="M1490 799Q1492.4 786.24 1501.04 788.66Q1505.36 771.06 1512.08 777Q1519.28 777 1521.2 788.66Q1528.88 784.26 1530.32 793.28Q1537.04 791.96 1538 799Z"
              fill="url(#to-dark-brick)"
            />
          </g>
        </g>
      </g>
      <rect
        className={styles.box}
        x="115.81"
        y="121.41"
        width="462"
        height="252"
        fill="#232323"
      />
      <polygon
        points="62.66 125.66 60.56 137.72 62.66 137.72 64.82 126.18 62.66 125.66"
        fill="#a83226"
      />
      <polygon
        points="89.72 126.49 91.81 138.55 89.72 138.55 87.55 127.01 89.72 126.49"
        fill="#a83226"
      />
      <path
        className={styles.box}
        d="M114.76,149.82a.55.55,0,0,1-.28-.07L98.6,140.42a.54.54,0,0,1-.27-.73.51.51,0,0,1,.27-.27c6.29-3.19,15.86-8.08,16.47-8.52a.54.54,0,0,1,.77.08.55.55,0,0,1-.06.76c-.49.43-11.26,5.91-15.79,8.21l15,8.81a.54.54,0,0,1,.2.74h0A.54.54,0,0,1,114.76,149.82Zm.34-18.88Z"
        fill="#a83226"
      />
      <path
        d="M69.09,100.17c-9.38.26-16.84,4.9-17.47,13.42s5.12,17.06,24.4,17.27,29.05-16.43,29.05-16.43l34.94-10-2-4h-34.6S84.83,99.73,69.09,100.17Z"
        fill="#a83226"
      />
      <path
        d="M51.62,113.43a16.41,16.41,0,0,0,.11,3.43c4.65.52,10.3-.78,14.75-1.08a9,9,0,0,0,4.76-1.2,6.51,6.51,0,0,0,2.39-4.47,11.71,11.71,0,0,0-3.62-10H69C59.57,100.41,52.25,104.9,51.62,113.43Z"
        fill="#771b1b"
      />
      <path
        d="M70,100.13H68.71a11.56,11.56,0,0,1,2.68,9A6.51,6.51,0,0,1,69,113.6a9.81,9.81,0,0,1-4.76,1.83c-3.79.25-8.45.61-12.63.57a6,6,0,0,0,.1.85c4.65.52,9.47-.13,13.92-.42a13,13,0,0,0,5.59-1.86,6.51,6.51,0,0,0,2.39-4.47A11.75,11.75,0,0,0,70,100.13Z"
        fill="#e25b4d"
      />
      <path
        d="M73.73,101.32c.14-.41,1.64-12,1.64-12h2.14L79.65,102Z"
        fill="#a83226"
      />
      <polygon
        points="136.16 100.43 140.01 93.42 141.78 93.42 140.01 104.44 136.16 100.43"
        fill="#a83226"
      />
      <polygon
        points="76.02 87.59 34.52 85.31 31.47 88.3 76.02 88.74 76.02 87.59"
        fill="#771b1b"
      />
      <polygon
        points="77.06 88.57 118.08 88.71 120.98 86.03 77.02 87.6 77.06 88.57"
        fill="#771b1b"
      />
      <path
        d="M78.6,88.34a2,2,0,1,1-2-2A2,2,0,0,1,78.6,88.34Z"
        fill="#e25b4d"
      />
      <polygon
        points="139.91 93.42 133.22 89.11 133.79 86.62 140.69 92.85 139.91 93.42"
        fill="#771b1b"
      />
      <polygon
        points="141.75 93.87 148 98.79 147.2 101.22 140.92 94.36 141.75 93.87"
        fill="#771b1b"
      />
      <path
        d="M51.6,137l47.4.73v2.6l-48.11-1.66s-3-.52-4.06-2.92a7.65,7.65,0,0,1-.73-4.05,11.07,11.07,0,0,0,2.08,3.43C50,137.2,51.6,137,51.6,137Z"
        fill="#a83226"
      />
      <path
        d="M57.44,105.15a7,7,0,0,0-2.77,4.52,2.45,2.45,0,0,0,.54,2.11,2.08,2.08,0,0,0,2.6-.08,5.49,5.49,0,0,0,1.53-2.34,7.54,7.54,0,0,1,1.35-2.47c.91-1,2.29-1.32,3.32-2.15a1.6,1.6,0,0,0,.71-1.5C64.11,100.89,58.39,104.41,57.44,105.15Z"
        fill="#a83226"
      />
      <path
        d="M141.47,95.39l-.78-.31-3,6.88-34.94,10S93,128.6,73.69,128.39C64,128.28,57.78,126.1,54,122.87c3.25,4.54,10,7.87,22,8,19.27.2,29.05-16.43,29.05-16.43l34.94-10Z"
        fill="#771b1b"
      />
      <path
        d="M143.06,93.61a2,2,0,1,1-2-2A2,2,0,0,1,143.06,93.61Z"
        fill="#e25b4d"
      />
      <path
        d="M87.79,110.12a14,14,0,0,0-6.86,0,2.76,2.76,0,0,0-1.59,1.06c-1,1.54,1,3.56.37,5.27-.41,1.21-1.85,1.67-3.1,1.93A67.33,67.33,0,0,1,52.1,119a12.74,12.74,0,0,0,1.37,3.06q14.61-.33,29.2-1.51c1-.08,2.25-.32,2.59-1.29.43-1.2-.88-2.78,0-3.69a2,2,0,0,1,1.74-.32,25.51,25.51,0,0,1,9.24,3.17A15.5,15.5,0,0,1,99.61,121a39.79,39.79,0,0,0,4.15-4.74A56.21,56.21,0,0,0,87.79,110.12Z"
        fill="#e25b4d"
      />
      <path
        d="M75,103a9.63,9.63,0,0,0,3.63,0,77.94,77.94,0,0,1,14,.18,14.72,14.72,0,0,0,4.14-.09c.45-.09,1-.34,1-.8s-.72-.8-1.29-.82c-1.18,0-2.36.12-3.54.2a51.51,51.51,0,0,1-10.16-.33A34.92,34.92,0,0,0,76,101c-.53,0-1.42-.1-1.83.32C73.47,102,74.26,102.78,75,103Z"
        fill="#a83226"
      />
      <rect
        className={styles.box}
        x="115.81"
        y="121.41"
        width="462"
        height="79"
        fill="#1a1a1a"
      />
      <text
        className={styles.text}
        transform="translate(125.81 180.35)"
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
        transform="translate(125.81 234.85)"
        fontSize="32"
        fill="#efedec"
        fontFamily="Avenir-Medium, Avenir"
        fontWeight="100"
      >
        {" "}
        location: toronto, canada{" "}
      </text>
      <text
        className={styles.text}
        transform="translate(125.81 273.29)"
        fontSize="32"
        fill="#efedec"
        fontFamily="Avenir-Medium, Avenir"
        fontWeight="100"
      >
        {" "}
        email: smitp505@gmail.com{" "}
      </text>
      <a href="https://www.linkedin.com/in/smit-patel-uoft/">
        <path
          className={styles.link}
          d="M141.73,328.64a18,18,0,1,0,18,18A18,18,0,0,0,141.73,328.64Zm-3,24h-3v-9h3Zm-1.5-10.34a1.67,1.67,0,1,1,1.65-1.66A1.65,1.65,0,0,1,137.23,342.3Zm12,10.34h-3v-4.29c0-2.83-3-2.59-3,0v4.29h-3v-9h3v1.64c1.31-2.43,6-2.61,6,2.32Z"
          fill="#efedec"
        />
      </a>
      <a href="https://github.com/smite1921">
        <path
          className={styles.link}
          d="M193.88,328.64a18.45,18.45,0,0,0-5.83,36c.92.18,1.22-.4,1.22-.88v-3.44c-5.14,1.12-6.21-2.18-6.21-2.18a4.9,4.9,0,0,0-2.05-2.7c-1.67-1.14.13-1.12.13-1.12a3.89,3.89,0,0,1,2.83,1.9,3.93,3.93,0,0,0,5.37,1.54,3.9,3.9,0,0,1,1.17-2.47c-4.1-.47-8.41-2.05-8.41-9.12a7.13,7.13,0,0,1,1.91-4.95,6.6,6.6,0,0,1,.17-4.89s1.56-.49,5.08,1.89a17.52,17.52,0,0,1,9.24,0c3.53-2.38,5.07-1.89,5.07-1.89a6.64,6.64,0,0,1,.19,4.89,7.13,7.13,0,0,1,1.89,4.95c0,7.09-4.31,8.65-8.42,9.11a4.4,4.4,0,0,1,1.26,3.41v5.07c0,.49.3,1.06,1.24.88a18.46,18.46,0,0,0-5.85-36Z"
          fill="#efedec"
        />
      </a>
      <a href="mailto:smitp505@gmail.com">
        <path
          className={styles.link}
          d="M246,328.64a18,18,0,1,0,18,18A18,18,0,0,0,246,328.64Zm10.49,10.47L246,347.61l-10.48-8.5Zm0,15h-21V341.35l10.5,8.51,10.5-8.51Z"
          fill="#efedec"
        />
      </a>
      <a href="https://www.instagram.com/smit._.p/">
        <path
          className={styles.link}
          d="M302,338.09c-1.11,0-1.44-.06-4.24-.06s-3.14,0-4.24.06c-2.85.13-4.18,1.48-4.31,4.31-.05,1.1-.06,1.43-.06,4.24s0,3.13.06,4.24c.13,2.82,1.45,4.18,4.31,4.31,1.1.05,1.43.06,4.24.06s3.13,0,4.24-.06c2.85-.13,4.17-1.49,4.31-4.31.05-1.11.06-1.44.06-4.24s0-3.14-.06-4.24C306.14,339.57,304.82,338.22,302,338.09ZM297.73,352a5.39,5.39,0,1,1,5.39-5.39A5.39,5.39,0,0,1,297.73,352Zm5.6-9.74a1.26,1.26,0,1,1,1.26-1.26A1.26,1.26,0,0,1,303.33,342.29Zm-2.1,4.35a3.5,3.5,0,1,1-3.5-3.5A3.5,3.5,0,0,1,301.23,346.64Zm-3.5-18a18,18,0,1,0,18,18A18,18,0,0,0,297.73,328.64ZM308.17,351c-.18,3.81-2.3,5.93-6.11,6.1-1.12.06-1.48.07-4.33.07s-3.21,0-4.33-.07c-3.82-.17-5.93-2.29-6.11-6.1-.05-1.12-.06-1.48-.06-4.33s0-3.21.06-4.33c.18-3.82,2.29-5.93,6.11-6.11,1.12-.05,1.48-.06,4.33-.06s3.21,0,4.33.06c3.82.18,5.93,2.3,6.11,6.11.05,1.12.06,1.48.06,4.33S308.22,349.85,308.17,351Z"
          fill="#efedec"
        />
      </a>
    </svg>
  )
}
