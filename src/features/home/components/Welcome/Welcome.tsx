import React from "react"
import { Header, Button, COLOR, FONT } from "@/components/ui"
import { GithubLogo, InstagramLogo } from "@/components/icons"
import { getCityLocation } from "@/config/location"
import { useVisitorCity } from "@/config/useVisitorCity"
import * as styles from "./Welcome.module.css"

export default function Welcome() {
  const city = useVisitorCity()

  return (
    <div style={{ margin: "auto" }}>
      <div className="s">
        <Header
          title="hello world! my name is"
          color={COLOR.WHITE}
          font={FONT.MONO}
        />
      </div>

      <div className="cal-xl">
        <div className={styles.name}>
          <Header title='"' color={COLOR.WHITE} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="S" color={COLOR.YELLOW} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="m" color={COLOR.ORANGE} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="i" color={COLOR.GREEN} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="t" color={COLOR.PURPLE} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header
            title="-"
            color={COLOR.BACKGROUND}
            font={FONT.CAL_SEMIBOLD_I}
          />
        </div>
        <div className={styles.name}>
          <Header title="P" color={COLOR.PINK} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="a" color={COLOR.BLUE} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="t" color={COLOR.YELLOW} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="e" color={COLOR.PEACH} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title="l" color={COLOR.GREEN} font={FONT.CAL_SEMIBOLD_I} />
        </div>
        <div className={styles.name}>
          <Header title='"' color={COLOR.WHITE} font={FONT.CAL_SEMIBOLD_I} />
        </div>
      </div>

      <div className="cal-l">
        <Header
          title={getCityLocation(city)}
          color={COLOR.BLUE}
          font={FONT.CAL_MED}
        />
        <Header
          title="software developer"
          color={COLOR.PINK}
          font={FONT.CAL_MED}
        />
      </div>

      <div className={styles.textbox}>
        <Header title="/**" color={COLOR.GREEN} font={FONT.MONO} />
        <div className={styles.commentLine}>
          <Header
            title={"\u00a0*\u00a0"}
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
          <Header
            title="I love building cool apps, bringing ideas to life, and solving complex problems."
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
        </div>
        <Header title={"\u00a0*"} color={COLOR.GREEN} font={FONT.MONO} />
        <div className={styles.commentLine}>
          <Header
            title={"\u00a0* @experience\u00a0"}
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
          <Header
            title={
              <>
                <a
                  className={styles.commentLink}
                  href="https://www.doordash.com/"
                >
                  DoorDash
                </a>
                {" · formerly "}
                <a
                  className={styles.commentLink}
                  href="https://www.shopify.com/"
                >
                  Shopify
                </a>
              </>
            }
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
        </div>
        <div className={styles.commentLine}>
          <Header
            title={"\u00a0* @education\u00a0"}
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
          <Header
            title={
              <>
                <a
                  className={styles.commentLink}
                  href="https://www.utoronto.ca/"
                >
                  University of Toronto
                </a>
                {" · CS & Physics"}
              </>
            }
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
        </div>
        <div className={styles.commentLine}>
          <Header
            title={"\u00a0* @projects\u00a0"}
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
          <Header
            title={
              <>
                <a
                  className={styles.commentLink}
                  href="https://play.google.com/store/apps/details?id=com.smitpatel.enigmamachine"
                >
                  Enigma Machine
                </a>
                {" · "}
                <a
                  className={styles.commentLink}
                  href="https://play.google.com/store/apps/details?id=com.smitpatel.g1app"
                >
                  G1 Ready
                </a>
              </>
            }
            color={COLOR.GREEN}
            font={FONT.MONO}
          />
        </div>
        <Header title={"\u00a0*/"} color={COLOR.GREEN} font={FONT.MONO} />
      </div>

      <div className="m">
        <div className={styles.actions}>
          <Button text="resume" link="/resume.pdf" />
          <span className={styles.actionsDivider} aria-hidden="true" />
          <a
            className={styles.socialButton}
            href="https://www.linkedin.com/in/smit-patel-uoft/"
            aria-label="LinkedIn"
          >
            <span className={styles.linkedinIcon}>in</span>
          </a>
          <a
            className={styles.socialButton}
            href="https://github.com/smite1921"
            aria-label="GitHub"
          >
            <GithubLogo />
          </a>
          <a
            className={styles.socialButton}
            href="mailto:smitp505@gmail.com"
            aria-label="Email"
          >
            <svg viewBox="0 0 32 24" aria-hidden="true">
              <rect x="1.5" y="1.5" width="29" height="21" />
              <path d="m2.5 3 13.5 11L29.5 3" />
            </svg>
          </a>
          <span className={styles.actionsDivider} aria-hidden="true" />
          <a
            className={styles.socialButton}
            href="https://www.instagram.com/smit._.p/"
            aria-label="Instagram"
          >
            <InstagramLogo />
          </a>
          <a
            className={styles.socialButton}
            href="https://vsco.co/smittp/gallery"
            aria-label="VSCO"
          >
            <span className={styles.vscoIcon}>VSCO</span>
          </a>
        </div>
      </div>
    </div>
  )
}
