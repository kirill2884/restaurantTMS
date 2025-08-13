import { Box, TextField, Typography } from "@mui/material"
import { CSSProperties } from "react"

type Props = {
    title:string,
    dateTimeFrom:string
    dateTimeTo:string,
    callbackFromFn:(date:string) => void 
    callbackToFn:(date:string) => void
}


const DateTimeInput:React.FC<Props> = ({callbackFromFn,callbackToFn, dateTimeFrom, dateTimeTo, title}) => {

  const style: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center", 
  };

  const styleDatesBox: CSSProperties = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center", 
    gap: "20px", 
    marginTop: "8px",
  };

    const styleDateBox: CSSProperties = {
    display: "flex",
    flexDirection: "row", 
    alignItems: "center", 
    gap: "8px", 
    };

    return <Box sx={style}>
                <Typography variant="h5" mb={2}>
                {title}
                </Typography>
                <Box sx={styleDatesBox}>
                    <Box sx={styleDateBox}>
                        <Typography variant="h5" mb={2}>From: </Typography>
                        <TextField type="datetime-local"  value={dateTimeFrom} onChange={(e) => callbackFromFn(e.target.value)} sx={{ mb: 3 }} />
                    </Box>
                    <Box sx={styleDateBox}>
                        <Typography variant="h5" mb={2}>To: </Typography>
                        <TextField type="datetime-local"  value={dateTimeTo} onChange={(e) => callbackToFn(e.target.value)} sx={{ mb: 3 }} />
                    </Box>
                </Box>   
            </Box>
}

export default DateTimeInput;