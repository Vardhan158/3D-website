import React from "react";

export const techNames = {
  python: "Python",
  django: "Django",
  react: "React",
  docker: "Docker",
  java: "Java",
  springboot: "Spring Boot",
  pytorch: "PyTorch",
  langchain: "LangChain",
  rag: "RAG & Vector DB",
  kafka: "Apache Kafka",
  spark: "Apache Spark",
  airflow: "Apache Airflow",
};

export function TechLogo({ id, size = 24 }) {
  switch (id) {
    case "python":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#3776AB"
            d="M63.3 3c-15.6 0-25.1 6.8-25.1 19.8v14.5h25.6v3.6H27.5C12.4 40.9 3 50.1 3 65c0 15.3 10.3 24.5 25.1 24.5h8.9V74.2c0-14.3 11.2-25.7 26.3-25.7h25.6V33C88.9 9.8 79.4 3 63.3 3zm-13 8.3c2.9 0 5.2 2.3 5.2 5.2 0 2.9-2.3 5.2-5.2 5.2-2.9 0-5.2-2.3-5.2-5.2 0-2.9 2.3-5.2 5.2-5.2z"
          />
          <path
            fill="#FFD43B"
            d="M64.7 125c15.6 0 25.1-6.8 25.1-19.8V90.7H64.2v-3.6h36.3c15.1 0 24.5-9.2 24.5-24.1 0-15.3-10.3-24.5-25.1-24.5h-8.9v15.3c0 14.3-11.2 25.7-26.3 25.7H39.1V95c0 23.2 9.5 30 25.6 30zm13-8.3c-2.9 0-5.2-2.3-5.2-5.2 0-2.9 2.3-5.2 5.2-5.2 2.9 0 5.2 2.3 5.2 5.2 0 2.9-2.3 5.2-5.2 5.2z"
          />
        </svg>
      );

    case "django":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <rect width="128" height="128" rx="24" fill="#092E20" />
          <path
            fill="#44B78B"
            d="M60 28h18v41.6c0 16.7-7.8 24.4-23.7 24.4-6.1 0-11.8-1.2-16.3-3.5l3.5-13.7c3.4 1.7 7.5 2.6 11.3 2.6 7.6 0 11.2-3.7 11.2-12.7V56.2C61.4 61 54.8 63 48.6 63 34.6 63 25 52.8 25 38.6 25 24.2 34.9 14 48.9 14c6.1 0 12.2 2.1 15.1 6.8V28zm-4.1 11.1c-2.5-3.6-6.6-5.4-11.1-5.4-6.4 0-11.1 5.2-11.1 14.6 0 9.2 4.6 14.4 11.1 14.4 4.5 0 8.7-1.8 11.1-5.4V39.1z"
          />
        </svg>
      );

    case "react":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="10" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="5">
            <ellipse cx="50" cy="50" rx="40" ry="16" />
            <ellipse
              cx="50"
              cy="50"
              rx="40"
              ry="16"
              transform="rotate(60 50 50)"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="40"
              ry="16"
              transform="rotate(120 50 50)"
            />
          </g>
        </svg>
      );

    case "docker":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#2496ED"
            d="M124.6 57.5c-3.1-2.2-8.6-3.2-13.8-1.6-1.5-6.8-6.7-12-13.9-14.7l-3.2-1.2v4.8c0 8.3-4.5 15.6-11.8 19.3H3.2l-.7 3.5c-1.8 9.5 1.1 19.2 7.7 26 7.4 7.6 17.5 11.2 31.8 11.2 24.3 0 45-12.7 54.7-33.8 6.5.3 12.9-1.5 17.6-5.2 4.4-3.5 8.1-8.9 10.3-14.3zm-104 3.7h13.2V48.1H20.6v13.1zm16.4 0H50V48.1H37v13.1zm16.4 0h13.1V48.1H53.4v13.1zm16.3 0h13.1V48.1H69.7v13.1zM37 44.8H50V31.7H37v13.1zm16.4 0h13.1V31.7H53.4v13.1zm16.3 0h13.1V31.7H69.7v13.1zm16.3 16.4h13.2V48.1H86v13.1zM53.4 31.7"
          />
        </svg>
      );

    case "java":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#E76F00"
            d="M46.7 94.4s-4.6 1.4-9.8 1.4c-8 0-11.4-3.8-11.4-8.8 0-7.8 8.8-12.9 23.4-15.6l3.4 6.7c-9 2-14 5.3-14 9.1 0 2.2 1.6 3.8 5.7 3.8 4 0 7.8-.8 11.2-2.1l1.5 5.5z"
          />
          <path
            fill="#5382A1"
            d="M72.2 45.1c3.8 4.2 6 9.6 6 15.8 0 13.9-10.9 24.7-27.1 27l-3.2-6.5c11.7-1.8 18.7-9 18.7-17.7 0-4.6-1.5-8.4-4.2-11.5l9.8-7.1zM38 108.5c16.3 0 35.1-4.7 44.2-14.8l-4.7-5.1c-7.3 8-22.3 11.9-36.8 11.9-12.1 0-22-2.8-28.7-7.8l-4.2 5.5c7.9 6.2 18.9 10.3 30.2 10.3z"
          />
          <path
            fill="#5382A1"
            d="M60.4 12c-4 7.6-1.2 16.1 4.7 21.6l-6.8 5.5c-8-7.6-11.2-19.4-5.3-29.8L60.4 12z"
          />
        </svg>
      );

    case "springboot":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#6DB33F"
            d="M64 6.7L13.3 36v58.7L64 124l50.7-29.3V36L64 6.7zm32.8 77.1L64 102.7 31.2 83.8V46.2L64 27.3l32.8 18.9v37.6z"
          />
          <path
            fill="#6DB33F"
            d="M74.8 51.5c-4.4-2.5-9.8-1.5-13.1 2.3l-9.1 10.5c-1.8 2.1-4.6 3.3-7.4 3.3-4.2 0-7.7-3.4-7.7-7.7 0-2.3 1-4.4 2.7-5.8l10.8-9.2c1.7-1.4 2.7-3.5 2.7-5.8 0-4.2-3.4-7.7-7.7-7.7-2.6 0-5 1.3-6.4 3.5l-8 12.3c-3.1 4.8-2.6 11.1 1.2 15.3 4.6 5 11.3 7.3 18 6.1 3.5-.6 6.8-2.4 9.3-5.2l9.1-10.5c1.4-1.6 3.5-2.5 5.7-2.3 3.6.3 6.4 3.3 6.3 6.9-.1 2.1-1.1 4.1-2.8 5.4l-11.7 9.1c-1.8 1.4-2.9 3.6-2.9 6 0 4.2 3.4 7.7 7.7 7.7 2.4 0 4.6-1.1 6.1-3l8.8-11.4c3.8-4.8 3.9-11.5.3-16.4z"
          />
        </svg>
      );

    case "pytorch":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#EE4C2C"
            d="M76.4 12.8c-1.8 0-3.6.8-4.9 2.1L53.7 32.7c-2.7 2.7-2.7 7 0 9.7 2.7 2.7 7 2.7 9.7 0l11.4-11.4v54.7c0 3.8 3.1 6.9 6.9 6.9s6.9-3.1 6.9-6.9V31l11.4 11.4c2.7 2.7 7 2.7 9.7 0 2.7-2.7 2.7-7 0-9.7L92.9 14.9c-1.3-1.3-3.1-2.1-4.9-2.1h-11.6z"
          />
          <circle cx="81.7" cy="18.9" r="6.9" fill="#EE4C2C" />
          <path
            stroke="#EE4C2C"
            strokeWidth="8"
            fill="none"
            d="M46 36.5C28.2 44.8 16 63 16 84c0 28.7 23.3 52 52 52s52-23.3 52-52c0-21-12.2-39.2-30-47.5"
          />
        </svg>
      );

    case "langchain":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <rect width="128" height="128" rx="24" fill="#1C3C3C" />
          <path
            fill="#22C55E"
            d="M40 38c-6.6 0-12 5.4-12 12v28c0 6.6 5.4 12 12 12h18c6.6 0 12-5.4 12-12V66H56v12H42V52h14v12h14V50c0-6.6-5.4-12-12-12H40zm48 52c6.6 0 12-5.4 12-12V50c0-6.6-5.4-12-12-12H70c-6.6 0-12 5.4-12 12v12h14V50h14v26H72V64H58v14c0 6.6 5.4 12 12 12h18z"
          />
        </svg>
      );

    case "rag":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <rect width="128" height="128" rx="24" fill="#8B5CF6" />
          <g fill="#FFFFFF">
            <circle cx="40" cy="40" r="10" />
            <circle cx="88" cy="40" r="10" />
            <circle cx="64" cy="88" r="12" />
            <path
              stroke="#FFFFFF"
              strokeWidth="5"
              fill="none"
              d="M40 40 L64 88 L88 40 M40 40 L88 40"
            />
          </g>
        </svg>
      );

    case "kafka":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#231F20"
            d="M64 12C35.3 12 12 35.3 12 64s23.3 52 52 52 52-23.3 52-52S92.7 12 64 12zm0 88c-19.9 0-36-16.1-36-36s16.1-36 36-36 36 16.1 36 36-16.1 36-36 36z"
          />
          <circle cx="64" cy="64" r="14" fill="#0056B3" />
          <circle cx="40" cy="48" r="8" fill="#231F20" />
          <circle cx="88" cy="48" r="8" fill="#231F20" />
          <circle cx="64" cy="90" r="8" fill="#231F20" />
        </svg>
      );

    case "spark":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#E25A1C"
            d="M64 8c1.5 18 10 32 26 40-16 8-24.5 22-26 40-1.5-18-10-32-26-40 16-8 24.5-22 26-40z"
          />
          <path
            fill="#E25A1C"
            d="M96 68c1 11 6 19 16 24-10 5-15 13-16 24-1-11-6-19-16-24 10-5 15-13 16-24z"
          />
          <path
            fill="#E25A1C"
            opacity="0.7"
            d="M36 78c.8 8 4.2 14 11.5 17.5-7.3 3.5-10.7 9.5-11.5 17.5-.8-8-4.2-14-11.5-17.5 7.3-3.5 10.7-9.5 11.5-17.5z"
          />
        </svg>
      );

    case "airflow":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 128 128"
          aria-hidden="true"
        >
          <path
            fill="#017CEE"
            d="M64 16c-26.5 0-48 21.5-48 48s21.5 48 48 48 48-21.5 48-48-21.5-48-48-48zm0 80c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"
          />
          <path fill="#017CEE" d="M64 36v28h28c0-15.5-12.5-28-28-28z" />
        </svg>
      );

    default:
      return null;
  }
}
