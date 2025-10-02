"use client";
import { useState } from "react";
import { currentWeekData, compareWeekData } from "../data/mockData";
import RevenueChart from "../components/RevenueChart";
import { BarChart3, Download } from "lucide-react";
import { formatNumber } from "@/utils";

// Filter Options
const filterOptions = [
  {
    key: "pos",
    label: "POS Revenue",
    color: "bg-black",
  },
  {
    key: "eatclub",
    label: "Eatclub Revenue",
    color: "bg-blue-600",
  },
  {
    key: "labour",
    label: "Labour Costs",
    color: "bg-orange-600",
  },
];

export default function Home() {
  const [compareMode, setCompareMode] = useState(false);
  const [filters, setFilters] = useState({
    pos: true,
    eatclub: true,
    labour: true,
  });

  const toggleFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="m-8 border border-gray-300 p-6 rounded-[30px] space-y-[30px]">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <span className="text-3xl font-semibold max-w-md">
          {compareMode
            ? "This Week's Revenue Trend vs Previous Period"
            : "This Week's Revenue Trend"}
        </span>
        <div className="flex items-center gap-5 ">
          {filterOptions.map((item) => (
            <label
              key={item.key}
              className="flex items-center gap-2 text-xl cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters[item.key]}
                onChange={() => toggleFilter(item.key)}
                className="accent-black w-5 h-5"
              />
              <span className="flex items-center gap-2">
                <span
                  className={`w-4 h-[2px] ${item.color} inline-block`}
                ></span>
                {item.label}
              </span>
            </label>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={`px-4 py-1 rounded-2xl font-medium transition text-lg flex items-center gap-2 ${
              compareMode
                ? "bg-gray-700 text-white"
                : "bg-orange-500 hover:bg-orange-600 text-white"
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            Compare to Previous
          </button>
          <button className="px-4 py-2 rounded-2xl border hover:bg-gray-100 flex items-center gap-2 ">
            <Download className="w-5 h-5" />
            Export PNG
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-9">
        <div className="bg-gray-100 p-4 rounded-lg space-y-1">
          <p className="text-gray-500 text-2xl">Total Revenue</p>
          <p className="text-3xl font-medium">
            {!compareMode ? (
              <span>${formatNumber(currentWeekData.totalRevenue)}</span>
            ) : (
              <>
                ${formatNumber(compareWeekData.summary.totalRevenue.current)}{" "}
                <span className="text-green-600 text-xl ml-2">
                  vs $
                  {formatNumber(compareWeekData.summary.totalRevenue.previous)}{" "}
                  ({compareWeekData.summary.totalRevenue.growthRate}%)
                </span>
              </>
            )}
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-gray-500 text-2xl">Average per Day</p>
          <p className="text-3xl font-medium">
            {!compareMode ? (
              <span>${formatNumber(currentWeekData.averagePerDay)}</span>
            ) : (
              <>
                ${formatNumber(compareWeekData.summary.averagePerDay.current)}{" "}
                <span className="text-green-600 text-xl ml-2">
                  vs $
                  {formatNumber(compareWeekData.summary.averagePerDay.previous)}{" "}
                  ({compareWeekData.summary.averagePerDay.growthRate}%)
                </span>
              </>
            )}
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-gray-500 text-2xl">Total Covers</p>
          <p className="text-3xl font-medium">
            {!compareMode ? (
              <span>{formatNumber(currentWeekData.totalCovers)}</span>
            ) : (
              <>
                {formatNumber(compareWeekData.summary.totalCovers.current)}{" "}
                <span className="text-green-600 text-xl ml-2">
                  vs{" "}
                  {formatNumber(compareWeekData.summary.totalCovers.previous)} (
                  {compareWeekData.summary.totalCovers.growthRate}%)
                </span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Ch*/}
      <div className="w-full flex justify-center">
        <RevenueChart compareMode={compareMode} />
      </div>
    </div>
  );
}
