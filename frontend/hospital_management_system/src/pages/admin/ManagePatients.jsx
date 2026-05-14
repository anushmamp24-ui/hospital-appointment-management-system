import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  Chip,
  Paper,
  TextField,
  InputAdornment,
} from "@mui/material";

import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SearchIcon from "@mui/icons-material/Search";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";

import { useEffect, useState } from "react";
import axios from "axios";

const ManagePatients = () => {

  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/api/admin/patients",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPatients(response.data);

    } catch (error) {

      console.log(
        "Error fetching patients",
        error
      );
    }
  };

  // FILTER SEARCH

  const filteredPatients = patients.filter((patient) =>
    patient.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <Box>

      {/* HEADER */}

      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 5,
          background:
            "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
          color: "white",
        }}
      >

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >

          <Box>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              Manage Patients
            </Typography>

            <Typography sx={{ opacity: 0.9 }}>
              View and manage patient records
            </Typography>

          </Box>

          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              width: 70,
              height: 70,
            }}
          >
            <PeopleAltIcon sx={{ fontSize: 40 }} />
          </Avatar>

        </Box>

      </Paper>

      {/* SEARCH */}

      <Paper
        sx={{
          p: 2,
          mb: 4,
          borderRadius: 4,
          boxShadow: 2,
        }}
      >

        <TextField
          fullWidth
          placeholder="Search patient by name..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

      </Paper>

      {/* PATIENT COUNT */}

      <Box sx={{ mb: 3 }}>

        <Typography
          variant="h6"
          fontWeight="bold"
        >
          Total Patients: {filteredPatients.length}
        </Typography>

      </Box>

      {/* PATIENT CARDS */}

      <Grid container spacing={3}>

        {filteredPatients.map((patient) => (

          <Grid
            item
            xs={12}
            sm={6}
            lg={4}
            key={patient.id}
          >

            <Card
              sx={{
                borderRadius: 5,
                boxShadow: 3,
                transition: "0.3s",
                height: "100%",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6,
                },
              }}
            >

              <CardContent sx={{ p: 3 }}>

                {/* TOP SECTION */}

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    mb: 3,
                  }}
                >

                  <Avatar
                    sx={{
                      bgcolor:
                        patient.gender === "Female"
                          ? "#ec4899"
                          : "#2563eb",
                      width: 65,
                      height: 65,
                    }}
                  >
                    {patient.gender === "Female" ? (
                      <FemaleIcon />
                    ) : (
                      <MaleIcon />
                    )}
                  </Avatar>

                  <Box>

                    <Typography
                      variant="h6"
                      fontWeight="bold"
                    >
                      {patient.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {patient.email}
                    </Typography>

                  </Box>

                </Box>

                {/* DETAILS */}

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                  }}
                >

                  <Typography>
                    <strong>Phone:</strong>{" "}
                    {patient.phone}
                  </Typography>

                  <Typography>
                    <strong>Age:</strong>{" "}
                    {patient.age}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >

                    <Typography>
                      <strong>Gender:</strong>
                    </Typography>

                    <Chip
                      label={patient.gender}
                      color={
                        patient.gender === "Female"
                          ? "secondary"
                          : "primary"
                      }
                      size="small"
                    />

                  </Box>

                </Box>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

      {/* EMPTY */}

      {filteredPatients.length === 0 && (

        <Paper
          sx={{
            mt: 5,
            p: 5,
            textAlign: "center",
            borderRadius: 4,
          }}
        >

          <PeopleAltIcon
            sx={{
              fontSize: 70,
              color: "#9ca3af",
              mb: 2,
            }}
          />

          <Typography
            variant="h6"
            color="text.secondary"
          >
            No patients found
          </Typography>

        </Paper>

      )}

    </Box>
  );
};

export default ManagePatients;