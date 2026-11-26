import { useCallback } from "react";
import { Itinerary } from "../types/trip";
import { convertCurrency, formatCurrencyAmount } from "../lib/currency";

// Clean weather condition text without Unicode emojis (which corrupt in standard jsPDF fonts)
function getWeatherConditionText(code: number): string {
  if (code === 0) return "Sunny";
  if (code <= 2) return "Partly Cloudy";
  if (code <= 3) return "Overcast";
  if (code <= 49) return "Foggy";
  if (code <= 59) return "Drizzle";
  if (code <= 69) return "Rainy";
  if (code <= 79) return "Snowy";
  if (code <= 84) return "Showers";
  if (code <= 99) return "Stormy";
  return "Mild";
}

// Strip rogue emojis and unicode surrogates that cause jsPDF garbled characters
function sanitizeText(str: string): string {
  if (!str) return "";
  return str
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function usePDF() {
  const downloadPDF = useCallback(
    async (
      itinerary: Itinerary,
      interests: string[],
      weatherDays?: { maxTemp: number; minTemp: number; weatherCode: number }[],
      activeCurrency: string = "USD"
    ) => {
      const { default: jsPDF } = await import("jspdf");

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const W = 210;
      const H = 297;
      const margin = 18;
      const contentW = W - margin * 2;
      let y = 0;

      // Palette
      type RGB = [number, number, number];
      const indigo: RGB = [79, 70, 229];
      const indigoDark: RGB = [67, 56, 202];
      const slate800: RGB = [30, 41, 59];
      const slate600: RGB = [71, 85, 105];
      const slate400: RGB = [148, 163, 184];
      const cardBg: RGB = [248, 250, 252];
      const white: RGB = [255, 255, 255];
      const amber: RGB = [217, 119, 6];
      const emerald: RGB = [16, 149, 106];

      // ==========================================
      // Header Banner
      // ==========================================
      doc.setFillColor(...indigo);
      doc.rect(0, 0, W, 42, "F");

      // Accent gradient bar at bottom of banner
      doc.setFillColor(...indigoDark);
      doc.rect(0, 40, W, 2, "F");

      // City Title
      doc.setTextColor(...white);
      doc.setFontSize(22);
      doc.setFont("helvetica", "bold");
      const cityTitle = sanitizeText(itinerary.city || "Custom Itinerary");
      doc.text(cityTitle, margin, 18);

      // Subtitle
      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const dateSubtitle =
        itinerary.startDate && itinerary.endDate
          ? `  |  Dates: ${itinerary.startDate} to ${itinerary.endDate}`
          : "";
      doc.text(
        `${itinerary.days?.length || 1}-Day Curated AI Travel Blueprint${dateSubtitle}`,
        margin,
        26
      );

      // Interests & Budget line
      doc.setFontSize(8.5);
      doc.setTextColor(224, 231, 255);
      const cleanInterests = interests.map(sanitizeText).join(" • ");
      const convertedBudget = itinerary.estimated_budget_usd
        ? convertCurrency(itinerary.estimated_budget_usd, "USD", activeCurrency)
        : null;
      const budgetText = convertedBudget
        ? `  |  Budget: ~${formatCurrencyAmount(convertedBudget, activeCurrency)}`
        : "";
      doc.text(`Interests: ${cleanInterests}${budgetText}`, margin, 34);

      y = 50;

      // ==========================================
      // Weather Forecast Strip (Clean Text - No Emojis)
      // ==========================================
      if (weatherDays && weatherDays.length > 0) {
        const stripHeight = 24;
        doc.setFillColor(...cardBg);
        doc.setDrawColor(226, 232, 240);
        doc.roundedRect(margin, y, contentW, stripHeight, 3, 3, "FD");

        // Strip Header
        doc.setFontSize(7.5);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...slate400);
        doc.text("DESTINATION WEATHER OUTLOOK", margin + 6, y + 6);

        const daysToShow = Math.min(weatherDays.length, 7);
        const colW = (contentW - 12) / daysToShow;

        weatherDays.slice(0, daysToShow).forEach((day, idx) => {
          const colX = margin + 6 + idx * colW + colW / 2;

          // Day label
          doc.setFontSize(7.5);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(...slate600);
          doc.text(`Day ${idx + 1}`, colX, y + 11, { align: "center" });

          // Clean Condition Text (e.g. Sunny, Cloudy)
          const condition = getWeatherConditionText(day.weatherCode);
          doc.setFontSize(7);
          doc.setFont("helvetica", "normal");
          doc.setTextColor(...indigo);
          doc.text(condition, colX, y + 15.5, { align: "center" });

          // Temperature
          doc.setFontSize(8.5);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(...slate800);
          doc.text(`${Math.round(day.maxTemp)}°C`, colX, y + 20.5, {
            align: "center",
          });
        });

        y += stripHeight + 8;
      }

      // ==========================================
      // Day Sections & Waypoints
      // ==========================================
      const daysList = Array.isArray(itinerary.days) ? itinerary.days : [];

      for (const day of daysList) {
        // Page break check before starting new day
        if (y > 235) {
          doc.addPage();
          y = 22;
        }

        // Day Pill Header
        doc.setFillColor(...indigo);
        doc.roundedRect(margin, y, contentW, 9, 2, 2, "F");

        doc.setTextColor(...white);
        doc.setFontSize(10.5);
        doc.setFont("helvetica", "bold");
        let dayDateText = "";
        if (itinerary.startDate) {
          const [yP, mP, dP] = itinerary.startDate.split("-").map(Number);
          if (yP && mP && dP) {
            const dateObj = new Date(yP, mP - 1, dP);
            dateObj.setDate(dateObj.getDate() + (day.day - 1));
            dayDateText = `  -  ${dateObj.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}`;
          }
        }
        doc.text(`DAY ${day.day}${dayDateText}`, margin + 5, y + 6.2);

        y += 14;

        const timeSlots = [
          {
            label: "MORNING",
            defaultTime: "09:00 AM",
            color: indigo,
            data: day.morning,
          },
          {
            label: "AFTERNOON",
            defaultTime: "02:00 PM",
            color: amber,
            data: day.afternoon,
          },
          {
            label: "EVENING",
            defaultTime: "07:30 PM",
            color: emerald,
            data: day.evening,
          },
        ];

        for (const slot of timeSlots) {
          if (!slot.data) continue;

          const rawActivity = slot.data.activity || "Explore city sights";
          const rawLocation = slot.data.location || `${itinerary.city} Center`;
          const cleanActivity = sanitizeText(rawActivity);
          const cleanLocation = sanitizeText(rawLocation);

          // Calculate wrapped lines to prevent any right-edge cutoff
          const textInnerW = contentW - 14; // Room for accent bar and margins
          doc.setFontSize(9.5);
          doc.setFont("helvetica", "bold");
          const activityLines: string[] = doc.splitTextToSize(
            cleanActivity,
            textInnerW
          );

          doc.setFontSize(8);
          doc.setFont("helvetica", "normal");
          const locationLines: string[] = doc.splitTextToSize(
            `Location: ${cleanLocation}`,
            textInnerW
          );

          // Dynamic card height
          const slotHeaderH = 6;
          const activityH = activityLines.length * 4.6;
          const locationH = locationLines.length * 4.0;
          const cardPadding = 7;
          const cardH = Math.max(
            20,
            slotHeaderH + activityH + locationH + cardPadding
          );

          // Check if card fits on current page
          if (y + cardH > 275) {
            doc.addPage();
            y = 22;
          }

          // Card Background
          doc.setFillColor(...cardBg);
          doc.setDrawColor(226, 232, 240);
          doc.roundedRect(margin, y, contentW, cardH, 2.5, 2.5, "FD");

          // Left Color Accent Bar
          doc.setFillColor(slot.color[0], slot.color[1], slot.color[2]);
          doc.rect(margin, y, 2.5, cardH, "F");

          // Slot Label + Time
          doc.setFontSize(7.5);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(slot.color[0], slot.color[1], slot.color[2]);
          doc.text(
            `${slot.label}  •  ${slot.defaultTime}`,
            margin + 6,
            y + 5.5
          );

          // Cost if available (Right aligned)
          if (slot.data.est_cost_usd !== undefined && slot.data.est_cost_usd !== null) {
            const convertedSpot = convertCurrency(
              slot.data.est_cost_usd,
              "USD",
              activeCurrency
            );
            const formattedCost = `Est. ${formatCurrencyAmount(convertedSpot, activeCurrency)}`;
            doc.setFontSize(7.5);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(...slate600);
            doc.text(
              formattedCost,
              margin + contentW - 5,
              y + 5.5,
              { align: "right" }
            );
          }

          // Render Activity Lines
          doc.setFontSize(9.5);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(...slate800);
          let currentTextY = y + 10.5;
          activityLines.forEach((line) => {
            doc.text(line, margin + 6, currentTextY);
            currentTextY += 4.6;
          });

          // Render Location Lines
          doc.setFontSize(8);
          doc.setFont("helvetica", "normal");
          doc.setTextColor(...slate600);
          locationLines.forEach((line) => {
            doc.text(line, margin + 6, currentTextY);
            currentTextY += 4.0;
          });

          y += cardH + 4;
        }

        y += 4;
      }

      // ==========================================
      // Multi-Page Footers (Page X of Y)
      // ==========================================
      const totalPages = doc.getNumberOfPages();
      for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);

        // Bottom separator bar
        doc.setFillColor(241, 245, 249);
        doc.rect(0, H - 12, W, 12, "F");

        doc.setFontSize(8);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(...slate400);
        doc.text("VoyageAI • Autonomous Smart Travel Planner", margin, H - 4.5);

        doc.text(`Page ${p} of ${totalPages}`, W - margin, H - 4.5, {
          align: "right",
        });
      }

      // Save document
      const fileSlug = (itinerary.city || "travel")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      doc.save(`${fileSlug}-itinerary.pdf`);
    },
    []
  );

  return { downloadPDF };
}
