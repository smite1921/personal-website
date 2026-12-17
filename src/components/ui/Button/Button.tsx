import React from "react"
import * as styles from "./Button.module.css"

interface ButtonProps {
  text: string
  link: string
  arrow?: boolean
}

export default function Button({ text, link, arrow = false }: ButtonProps) {
  return (
    <a href={link} className={styles.button}>
      <span data-text={text} className={styles.block} />
      {text}
      {arrow && (
        <svg
          className={styles.arrow}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path d="M4 28 28 4M14 4h14v14" />
        </svg>
      )}
    </a>
  )
}
