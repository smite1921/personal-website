import React from "react"
import { Nav } from "@/components/layout"
import { Social } from "@/components/Social"
import { Header, COLOR, FONT } from "@/components/ui"
import SFSkyline from "@/features/contact/components/SFSkyline"
import NYCSkyline from "@/features/contact/components/NYCSkyline"
import TorontoSkyline from "@/features/contact/components/TorontoSkyline"
import { getCityLocation } from "@/config/location"
import { useVisitorCity } from "@/config/useVisitorCity"
import * as styles from "./Contact.module.css"

export default function Contact() {
  const city = useVisitorCity()
  const Skyline =
    city === "toronto"
      ? TorontoSkyline
      : city === "new-york"
        ? NYCSkyline
        : SFSkyline

  return (
    <div id="contact" className={styles.container}>
      <div className={styles.nav}>
        <Nav />
      </div>

      <Skyline />

      <div className={styles.bottom}>
        <div className={styles.mobile}>
          <div className={`${styles.title} cal-l`}>
            <Header title="contact" color={COLOR.WHITE} font={FONT.CAL_MED} />
          </div>

          <div className={`${styles.body} m`}>
            <Header
              title={`location: ${getCityLocation(city)}`}
              color={COLOR.WHITE}
              font={FONT.AVENIR_MED}
            />
            <Header
              title="email: smitp505@gmail.com"
              color={COLOR.WHITE}
              font={FONT.AVENIR_MED}
            />
          </div>
          <div className={styles.links}>
            <Social />
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <div className="xs">
          <Header
            title={`this website was designed and made by smit patel.`}
            font={FONT.MONO}
            color={COLOR.WHITE}
          />
          <Header
            title="credits"
            link="/credits"
            font={FONT.MONO}
            color={COLOR.WHITE}
          />
        </div>
      </div>
    </div>
  )
}
