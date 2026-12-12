const SNOWFLAKE_COUNT = 18;

/** Псевдовипадкові, але сталі параметри сніжинок (однакові на кожному рендері) */
export const SNOWFLAKES = Array.from({ length: SNOWFLAKE_COUNT }, (_, index) => {
  const duration = 9 + (index % 5) * 2;
  return {
    id: index,
    left: `${(index * 37 + 5) % 100}%`,
    size: `${4 + (index % 4) * 2}px`,
    duration: `${duration}s`,
    // Відʼємна затримка: сніг уже йде, коли екран відкрився
    delay: `-${(index * 2.3) % duration}s`,
    drift: `${((index % 3) - 1) * 24}px`,
  };
});
