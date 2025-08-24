import logo from "./logo.svg";
import "./App.css";
import Test from "./Test";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import { Button } from "@mui/material";

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" style={{}}>
          {/* CONTENT CONTAINER  */}
          <div
            style={{
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection:"column"
            }}
          >
            {/* CARD */}
            <div
              dir="rtl"
              style={{
                width: "100%",
                background: "rgb(28 52 91 / 36%)",
                color: "white",
                padding: "10px",
                borderRadius: "15px",
                boxShadow: "0px 11px 1px rgba(0,0,0,0.05) ",
              }}
            >
              {/* CONTENT */}
              <div style={{}}>
                {/* CITY & Time */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "end",
                    justifyContent: "start",
                    marginRight: "20px",
                  }}
                  dir="rtl"
                >
                  <Typography variant="h2">الرياض</Typography>

                  <Typography variant="h5" style={{ marginRight: "20px" }}>
                    الاثنين ١٠-١-٢٠٤٠{" "}
                  </Typography>
                </div>
                {/* ===CITY & Time ====*/}

                <hr />

                {/* DEGREE & DESCRIPION */}
                <div>
                  {/* Temp */}
                  <div>
                    <Typography variant="h1" style={{ textAlign: "right" }}>
                      38
                    </Typography>

                    {/* TODO: TEMP IMAGE */}
                  </div>
                  {/*===Temp==== */}
                  <Typography variant="h6" style={{}}>
                    broken clouds
                  </Typography>

                  {/* MIN & MAX */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "column",
                    }}
                  >
                    <h5>الصغرى: 34</h5>
                    <h5>الكبرى: 34</h5>

                    {/* CONTAINER OF DEGREE + CLOUD ICON */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-around",
                      }}
                    >
                      <CloudIcon
                        style={{ fontSize: "200px", color: "white" }}
                      />
                    </div>
                  </div>

                  {/* ==DEGREE & DESCRIPION ==*/}
                </div>
                {/*=== CONTAINER OF DEGREE + CLOUD ICON ===*/}
              </div>
              {/*-- CONTENT-- */}
            </div>
            {/* ---CARD--- */}

            {/* Translation CONTAINER */}
          <div
          dir="rtl"
          style={{
           width:"100%",
            display:"flex",
           
            justifyContent:"end",
            marginTop:"20px"
          }}>
              <Button style={{color:"white"}} variant="text">انجليزي</Button>
          </div>
            {/* Translation CONTAINER */}
          </div>
          {/*== CONTENT CONTAINER == */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
