import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");

  const [usernameError, setUsernameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [departmentError, setDepartmentError] = useState(false);

  const handleLogin = () => {
    let isValid = true;

    setUsernameError(false);
    setPasswordError(false);
    setDepartmentError(false);

    if (username.trim() === "") {
      setUsernameError(true);
      isValid = false;
    }

    if (password.trim() === "") {
      setPasswordError(true);
      isValid = false;
    }

    if (department === "") {
      setDepartmentError(true);
      isValid = false;
    }

    if (isValid) {
      navigate("/dashboard");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F4F6F8",
      }}
    >
      {/* Header */}

      <Box
        sx={{
          background: "linear-gradient(to right,#1565C0,#0D47A1)",
          color: "white",
          py: 2,
          textAlign: "center",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
          }}
        >
          Rajiv Gandhi University of Health Sciences
        </Typography>

        <Typography variant="subtitle1">
          Finance Management System
        </Typography>
      </Box>

      {/* Login Card */}

      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Paper
          elevation={6}
          sx={{
            width: 430,
            p: 4,
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              color: "#1565C0",
              mb: 3,
            }}
          >
            Login
          </Typography>

          {/* Username */}

          <Typography sx={{ mb: 1 }}>
            Username <span style={{ color: "red" }}>*</span>
          </Typography>

          <TextField
            fullWidth
            size="small"
            placeholder="Enter Username"
            value={username}
            error={usernameError}
            helperText={usernameError ? "Username is required" : ""}
            onChange={(e) => {
              setUsername(e.target.value);
              setUsernameError(false);
            }}
          />

          {/* Password */}

          <Typography sx={{ mt: 2, mb: 1 }}>
            Password <span style={{ color: "red" }}>*</span>
          </Typography>

          <TextField
            fullWidth
            size="small"
            type="password"
            placeholder="Enter Password"
            value={password}
            error={passwordError}
            helperText={passwordError ? "Password is required" : ""}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError(false);
            }}
          />

          {/* Department */}

          <Typography sx={{ mt: 2, mb: 1 }}>
            Department <span style={{ color: "red" }}>*</span>
          </Typography>

          <TextField
            fullWidth
            select
            size="small"
            value={department}
            error={departmentError}
            helperText={
              departmentError ? "Please select Department" : ""
            }
            onChange={(e) => {
              setDepartment(e.target.value);
              setDepartmentError(false);
            }}
          >
            <MenuItem value="">Select Department</MenuItem>

            <MenuItem value="Finance">Finance</MenuItem>

            <MenuItem value="Administration">
              Administration
            </MenuItem>

            <MenuItem value="Examination">
              Examination
            </MenuItem>

            <MenuItem value="IT">
              IT Department
            </MenuItem>
          </TextField>

          {/* Login Button */}

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 4,
              height: 45,
              textTransform: "none",
              fontWeight: "bold",
              background:
                "linear-gradient(to right,#1565C0,#0D47A1)",
            }}
            onClick={handleLogin}
          >
            Login
          </Button>
        </Paper>
      </Box>

      {/* Footer */}

      <Box
        sx={{
          background: "linear-gradient(to right,#1565C0,#0D47A1)",
          color: "white",
          textAlign: "center",
          py: 1.5,
        }}
      >
        <Typography variant="body2">
          © 2026 Rajiv Gandhi University of Health Sciences. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;