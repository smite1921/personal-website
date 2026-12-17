import React from "react"
import { Header, COLOR, FONT } from "@/components/ui"
import { useResizeDetector } from "react-resize-detector"
import * as styles from "./Timeline.module.css"

interface TimelineProps {
  activeIndex: number
  hoverIndex: number
  setHover: (index: number) => void
  setActive: (index: number) => void
  hover: (index: number) => void
  compact?: boolean
}

interface TimelineDate {
  year: number
  month: number
}

interface TimelineExperience {
  index: number
  start: TimelineDate
  end?: TimelineDate
}

// Keep dates here; bar positions and the year labels are calculated from them.
const experiences: TimelineExperience[] = [
  { index: 0, start: { year: 2017, month: 9 }, end: { year: 2023, month: 6 } },
  { index: 1, start: { year: 2018, month: 9 }, end: { year: 2018, month: 12 } },
  { index: 2, start: { year: 2019, month: 5 }, end: { year: 2019, month: 12 } },
  { index: 3, start: { year: 2022, month: 5 }, end: { year: 2023, month: 4 } },
  { index: 4, start: { year: 2023, month: 6 }, end: { year: 2025, month: 9 } },
  { index: 5, start: { year: 2025, month: 9 } },
]

function getYearSlot(
  date: TimelineDate,
  startYear: number,
  slotsPerYear: number,
) {
  const slotInYear = Math.floor(((date.month - 1) / 12) * slotsPerYear)
  return (date.year - startYear) * slotsPerYear + slotInYear
}

export default function Timeline({
  activeIndex,
  hoverIndex,
  setHover,
  setActive,
  hover,
  compact = false,
}: TimelineProps) {
  const { width = 0, ref } = useResizeDetector()
  const currentDate = new Date()
  const startYear = Math.min(...experiences.map(({ start }) => start.year))
  const endYear = Math.max(
    currentDate.getFullYear() + 1,
    ...experiences.map(({ end }) => end?.year ?? currentDate.getFullYear()),
  )
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, index) => startYear + index,
  )
  const gridScale = Math.max(1, Math.floor(width / years.length / 20 / 2))
  const slotsPerYear = gridScale * 2
  const columnCount = years.length * slotsPerYear
  const rowCount = (experiences.length * 2 + 1) * gridScale
  const cellCount = columnCount * rowCount
  const displayExperiences = [...experiences].sort(
    (first, second) =>
      second.start.year * 12 +
      second.start.month -
      (first.start.year * 12 + first.start.month),
  )
  const colors = [
    "#b8b8b6",
    "#b8b8b6",
    "#b8b8b6",
    "#b8b8b6",
    "#b8b8b6",
    "#b8b8b6",
  ]

  if (hoverIndex !== -1) colors[hoverIndex] = "#efedec"
  if (activeIndex !== -1) colors[activeIndex] = "#ecc20f"

  return (
    <div className={styles.timelineWrapper} ref={ref}>
      <div
        className={`${styles.timeline} ${compact ? styles.compact : ""}`}
        style={{
          aspectRatio: `${columnCount} / ${rowCount}`,
          gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rowCount}, minmax(0, 1fr))`,
        }}
      >
        {compact ? (
          <div
            className={styles.yearLines}
            style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}
            aria-hidden="true"
          >
            {years.map((year, index) => (
              <div
                key={year}
                className={styles.yearLine}
                style={{
                  borderRight:
                    index === years.length - 1
                      ? "0.25px solid #efedec"
                      : "none",
                }}
              />
            ))}
          </div>
        ) : (
          <div
            className={styles.gridLines}
            style={{
              gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rowCount}, minmax(0, 1fr))`,
            }}
            aria-hidden="true"
          >
            {Array.from({ length: cellCount }, (_, index) => {
              const row = Math.floor(index / columnCount)
              const column = index % columnCount

              return (
                <div
                  key={index}
                  className={styles.gridCell}
                  style={{
                    borderTop: row === 0 ? "0.25px solid #efedec" : "none",
                    borderRight:
                      column === columnCount - 1
                        ? "0.25px solid #efedec"
                        : "none",
                  }}
                />
              )
            })}
          </div>
        )}

        {displayExperiences.map(({ index, start, end }, position) => {
          const startColumn = getYearSlot(start, startYear, slotsPerYear) + 1
          const endDate = end ?? {
            year: currentDate.getFullYear(),
            month: currentDate.getMonth() + 1,
          }
          const endColumn = getYearSlot(endDate, startYear, slotsPerYear) + 2

          return (
            <button
              key={index}
              type="button"
              className={styles.experienceBar}
              style={{
                backgroundColor: colors[index],
                gridColumn: `${startColumn} / ${endColumn}`,
                gridRow: `${(position * 2 + 1) * gridScale + 1} / span ${gridScale}`,
              }}
              onClick={() => setActive(index)}
              onMouseOver={() => hover(index)}
              onMouseLeave={() => setHover(-1)}
              aria-label={`Select experience ${index + 1}`}
            />
          )
        })}
      </div>

      <div
        className={styles.dates}
        style={{
          gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))`,
        }}
      >
        {years.map((year, index) => {
          const showLabel =
            !compact || index % 2 === 0 || index === years.length - 1

          return (
            <div key={year} aria-label={year.toString()}>
              {showLabel && (
                <Header
                  title={year.toString()}
                  color={COLOR.WHITE}
                  font={FONT.MONO}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
