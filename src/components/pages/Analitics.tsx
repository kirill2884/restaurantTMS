import { Box, Typography } from "@mui/material";
import DateTimeInput from "../common/DateTimeInput";
import { toDateTimeLocalString } from "@/utils/DateFunctions";
import { useState, useEffect } from "react";
import { AnalyticsData } from "@/types/AnalyticsData";
import { fetchAnalytics } from "@/services/AnalyticsService";



const Analitics: React.FC = () => {
const [dateFrom, setDateFrom] = useState(() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); 
  return toDateTimeLocalString(today);
});

const [dateTo, setDateTo] = useState(() => {
  const today = new Date();
  today.setHours(23, 59, 0, 0);
  return toDateTimeLocalString(today);
})

  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);


  useEffect(() => {
    fetchAnalytics(dateFrom,dateTo)
    .then(setAnalytics);
  }, [dateFrom, dateTo]);

  const mainStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 24,
  };

  const metricStyle: React.CSSProperties = {
    marginTop: 16,
    padding: 16,
    border: "1px solid #ccc",
    borderRadius: 8,
    width: "100%",
    maxWidth: 500,
  };

  return (
    <Box sx={mainStyle}>
      <DateTimeInput
        callbackFromFn={setDateFrom}
        callbackToFn={setDateTo}
        dateTimeFrom={dateFrom}
        dateTimeTo={dateTo}
        title="Выберите дату и время для анализа"
      />

      {analytics && (
        <>
          <Box style={metricStyle}>
            <Typography variant="h6">Количество посетителей:</Typography>
            <Typography>{analytics.visitorsCount}</Typography>
          </Box>

          <Box style={metricStyle}>
            <Typography variant="h6">Часы пик:</Typography>
            {analytics.peakHours.map((h) => (
              <Typography key={h.hour}>
                {h.hour}:00 - {h.count} бронирований
              </Typography>
            ))}
          </Box>

          <Box style={metricStyle}>
            <Typography variant="h6">Среднее время пребывания:</Typography>
            <Typography>{analytics.avgDurationMin.toFixed(1)} минут</Typography>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Analitics;
