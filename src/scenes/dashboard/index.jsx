import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { mockTransactions } from "../../data/mockData";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import EmailIcon from "@mui/icons-material/Email";
import FactoryIcon from '@mui/icons-material/Factory';
import EventBusySharpIcon from '@mui/icons-material/EventBusySharp';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import Header from "../../components/Header";
import RedoIcon from '@mui/icons-material/Redo';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import LineChart from "../../components/LineChart";
import GeographyChart from "../../components/GeographyChart";
import BarChart from "../../components/BarChart";
import StatBox from "../../components/StatBox";
import ProgressCircle from "../../components/ProgressCircle";

import FilterAltIcon from '@mui/icons-material/FilterAlt';

const Dashboard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box m="20px" overflow="auto"width="100%">
      {/* HEADER */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Welcome to your dashboard" />

        <Box display="flex" alignItems="baseline"  gap="10px" marginTop="-20px">
          <Box>
          <Button
            sx={{
              backgroundColor: colors.blueAccent[700],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
              marginTop:"-30%",
              marginLeft:"-35%"
            }}
          >
            <DownloadOutlinedIcon sx={{ m: "10px" }} />
          
          </Button>
          </Box>
         
          <Box>
          <Button
            sx={{
              backgroundColor: colors.blueAccent[700],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
              marginTop:"-35%",
              marginLeft:"-35%"
            }}
          >
            <FilterAltIcon sx={{ m: "10px" }} />
          
          </Button>
          </Box>
        </Box>
      </Box>

      {/* GRID & CHARTS */}
      <Box
      display="flex"
      width="95%"
      gap="10px"
      marginTop="-3%"
      
      >
       
       <Box
        border="1px solid"
        padding="12px"
       >
        <Box display="flex" justifyContent="space-between">
        <h3>Productivity</h3>
        <Box
        >
        <OpenInFullIcon/>
        </Box>
       
        </Box>
      <Box
        display="Flex"
        // gridTemplateColumns="repeat(12, 1fr)"
        // gridAutoRows="160px"
        gap="20px"
      >
        {/* ROW 1 */}
        
        <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Planed 200"
            subtitle="Actual 75"
            progress="0.375"
            increase="37.5%"
            
            icon={
              <FactoryIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box>
        <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Planed 200"
            subtitle="Reject 10"
            progress="0.05"
            increase="5%"
            
            icon={
              <EventBusySharpIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box>
        {/* <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Planed 200"
            subtitle="Actual 35"
            progress="0.175"
            increase="17.5%"
            
            icon={
              <FactoryIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box>
        <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Planed 200"
            subtitle="Reject 2"
            progress="0.001"
            increase="1%"
            
            icon={
              <EventBusySharpIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box> */}

        {/* ROW 2 */}
       
        {/* <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          overflow="auto"
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            borderBottom={`4px solid ${colors.primary[500]}`}
            colors={colors.grey[100]}
            p="15px"
          >
            <Typography color={colors.grey[100]} variant="h5" fontWeight="600">
              Recent Transactions
            </Typography>
          </Box>
          {mockTransactions.map((transaction, i) => (
            <Box
              key={`${transaction.txId}-${i}`}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              borderBottom={`4px solid ${colors.primary[500]}`}
              p="15px"
            >
              <Box>
                <Typography
                  color={colors.greenAccent[500]}
                  variant="h5"
                  fontWeight="600"
                >
                  {transaction.txId}
                </Typography>
                <Typography color={colors.grey[100]}>
                  {transaction.user}
                </Typography>
              </Box>
              <Box color={colors.grey[100]}>{transaction.date}</Box>
              <Box
                backgroundColor={colors.greenAccent[500]}
                p="5px 10px"
                borderRadius="4px"
              >
                ${transaction.cost}
              </Box>
            </Box>
          ))}
        </Box> */}

        {/* ROW 3 */}
        {/* <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          p="30px"
        >
          <Typography variant="h5" fontWeight="600">
            Campaign
          </Typography>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            mt="25px"
          >
            <ProgressCircle size="125" />
            <Typography
              variant="h5"
              color={colors.greenAccent[500]}
              sx={{ mt: "15px" }}
            >
              $48,352 revenue generated
            </Typography>
            <Typography>Includes extra misc expenditures and costs</Typography>
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{ padding: "30px 30px 0 30px" }}
          >
            Sales Quantity
          </Typography>
          <Box height="250px" mt="-20px">
            <BarChart isDashboard={true} />
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          padding="30px"
        >
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{ marginBottom: "15px" }}
          >
            Geography Based Traffic
          </Typography>
          <Box height="200px">
            <GeographyChart isDashboard={true} />
          </Box>
        </Box> */}

      </Box>
      </Box>
      <Box
      border="1px solid"
      padding="12px"
      >
        <Box display="flex" justifyContent="space-between">
        <h3>Quality</h3>
        <Box
        >
        <OpenInFullIcon/>
        </Box>
       
        </Box>
       

      <Box
        display="Flex"
        // gridTemplateColumns="repeat(12, 1fr)"
        // gridAutoRows="160px"
        gap="20px"
      >
        {/* ROW 1 */}
        
        <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Current Hr Rework"
            // subtitle="Actual 75"
            progress="0.375"
            increase="37.5%"
            
            icon={
              <RedoIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box>
        <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Current Hr Rejection"
            // subtitle="Reject 10"
            progress="0.05"
            increase="5%"
            
            icon={
              <ThumbDownIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box>
        {/* <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Planed 200"
            subtitle="Actual 35"
            progress="0.175"
            increase="17.5%"
            
            icon={
              <FactoryIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box>
        <Box
          //gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="Planed 200"
            subtitle="Reject 2"
            progress="0.001"
            increase="1%"
            
            icon={
              <EventBusySharpIcon
                sx={{  fontSize: "66px" }}
              />
            }
          />
        </Box> */}

        {/* ROW 2 */}
       
        {/* <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          overflow="auto"
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            borderBottom={`4px solid ${colors.primary[500]}`}
            colors={colors.grey[100]}
            p="15px"
          >
            <Typography color={colors.grey[100]} variant="h5" fontWeight="600">
              Recent Transactions
            </Typography>
          </Box>
          {mockTransactions.map((transaction, i) => (
            <Box
              key={`${transaction.txId}-${i}`}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              borderBottom={`4px solid ${colors.primary[500]}`}
              p="15px"
            >
              <Box>
                <Typography
                  color={colors.greenAccent[500]}
                  variant="h5"
                  fontWeight="600"
                >
                  {transaction.txId}
                </Typography>
                <Typography color={colors.grey[100]}>
                  {transaction.user}
                </Typography>
              </Box>
              <Box color={colors.grey[100]}>{transaction.date}</Box>
              <Box
                backgroundColor={colors.greenAccent[500]}
                p="5px 10px"
                borderRadius="4px"
              >
                ${transaction.cost}
              </Box>
            </Box>
          ))}
        </Box> */}

        {/* ROW 3 */}
        {/* <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          p="30px"
        >
          <Typography variant="h5" fontWeight="600">
            Campaign
          </Typography>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            mt="25px"
          >
            <ProgressCircle size="125" />
            <Typography
              variant="h5"
              color={colors.greenAccent[500]}
              sx={{ mt: "15px" }}
            >
              $48,352 revenue generated
            </Typography>
            <Typography>Includes extra misc expenditures and costs</Typography>
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{ padding: "30px 30px 0 30px" }}
          >
            Sales Quantity
          </Typography>
          <Box height="250px" mt="-20px">
            <BarChart isDashboard={true} />
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          padding="30px"
        >
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{ marginBottom: "15px" }}
          >
            Geography Based Traffic
          </Typography>
          <Box height="200px">
            <GeographyChart isDashboard={true} />
          </Box>
        </Box> */}

      </Box>
      </Box>
      </Box>
       <Box
          gridColumn="span 8"
          gridRow="span 2"
          
        
        >
          <Box 
          width="95%"
          height={400}
          // backgroundColor={colors.primary[400]}
          >
          <Box
            mt="25px"
            p="0 30px"
            display="flex "
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
             
              <Typography
                variant="h3"
                fontWeight="bold"
                color={colors.greenAccent[500]}
              >
               Hourly Productivity & Efficiency 
              </Typography>
            </Box>
            <Box>
              <IconButton>
                <DownloadOutlinedIcon
                  sx={{ fontSize: "26px", color: colors.greenAccent[500] }}
                />
              </IconButton>
            </Box>
          </Box>
          <Box height="300px" m="-20px 0 0 0">
            <BarChart isDashboard={true} />
          </Box></Box>
        </Box>
    </Box>
  );
};

export default Dashboard;
