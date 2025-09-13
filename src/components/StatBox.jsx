import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../theme";
import ProgressCircle from "./ProgressCircle";
import Header from "./Header";

const StatBox = ({ title, subtitle, icon, progress, increase }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const Rework = title.includes("Rework") ? true : false;
  const Rejection = title.includes("Rejection") ? true : false;
  console.log(Rework);
  return (
    <Box width="100%" m="0 30px">
      <Box display="flex" justifyContent="space-between">
        <Box>
          {icon}
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{ color: colors.grey[100] }}
          >
            {title}
          </Typography>
        </Box>
        <Box>
          {Rework ? (
            <h1 style={{ fontSize: "80px" }}>10</h1>
          ) : (
            <Box>
              {Rejection ? (
                <h1 style={{ fontSize: "80px" }}>5</h1>
              ) : (
                <ProgressCircle progress={progress} subtitle={subtitle} />
              )}
            </Box>
          )}
        </Box>
      </Box>
      <Box display="flex" justifyContent="space-between" mt="2px">
        <Typography variant="h3" sx={{ color: colors.greenAccent[500] }}>
          {subtitle}
        </Typography>
        <Typography
          variant="h3"
          fontStyle="italic"
          sx={{ color: colors.greenAccent[600] }}
        >
          {increase}
        </Typography>
      </Box>
    </Box>
  );
};

export default StatBox;
