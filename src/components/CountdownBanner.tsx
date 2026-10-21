import React from "react";

export const CountdownBanner = () => {
  const getFormattedDate = () => {
    const date = new Date();
    const estDate = new Date(
      date.toLocaleString("en-US", { timeZone: "America/New_York" }),
    );

    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const dayName = days[estDate.getDay()];
    const monthName = months[estDate.getMonth()];
    const dateNum = estDate.getDate();

    const getOrdinalNum = (n: number) => {
      return (
        n +
        (n > 0
          ? ["th", "st", "nd", "rd"][
              (n > 3 && n < 21) || n % 10 > 3 ? 0 : n % 10
            ]
          : "")
      );
    };

    return `${dayName} ${getOrdinalNum(dateNum)} ${monthName}`;
  };

  const formattedDate = getFormattedDate();

  return (
    <div className="w-full bg-[#B31924] py-3 px-4 flex items-center justify-center z-50 relative border-b border-black mb-5 text-center">
      <div className="flex items-center gap-2 text-white font-bold text-sm md:text-xl uppercase font-headline tracking-wide">
        <span>
          🔥 67% OFF SALE ENDS {formattedDate.toUpperCase()} @ 12AM EST
        </span>
      </div>
    </div>
  );
};
