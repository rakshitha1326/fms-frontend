import React, { useState } from "react";
import {
  Dialog,
  Box,
  Typography,
  TextField,
  Button,
} from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
}

const ChangePasswordDialog: React.FC<Props> = ({
  open,
  onClose,
}) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [currentError, setCurrentError] = useState(false);
  const [newError, setNewError] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const [matchError, setMatchError] = useState("");

  const clearData = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setCurrentError(false);
    setNewError(false);
    setConfirmError(false);
    setMatchError("");
  };

  const handleClose = () => {
    clearData();
    onClose();
  };

 const handleSubmit = () => {
  let isValid = true;

  setCurrentError(false);
  setNewError(false);
  setConfirmError(false);
  setMatchError("");

  // Required field validation
  if (currentPassword.trim() === "") {
    setCurrentError(true);
    isValid = false;
  }

  if (newPassword.trim() === "") {
    setNewError(true);
    isValid = false;
  }

  if (confirmPassword.trim() === "") {
    setConfirmError(true);
    isValid = false;
  }

  if (!isValid) return;

  // Minimum length
  if (newPassword.length < 10) {
    setMatchError("Password must be at least 10 characters.");
    return;
  }

  // Only A-Z, a-z, 0-9, # ! $
  const validCharacters = /^[A-Za-z0-9#!$]+$/;

  if (!validCharacters.test(newPassword)) {
    setMatchError(
      "Only letters, numbers and # ! $ are allowed."
    );
    return;
  }

  // Must contain at least one special character
  if (!/[#!$]/.test(newPassword)) {
    setMatchError(
      "Password must contain at least one special character (#, ! or $)."
    );
    return;
  }

  // No consecutive repeated characters
  if (/(.)\1/.test(newPassword)) {
    setMatchError(
      "Password should not contain repeated consecutive characters."
    );
    return;
  }

  // Passwords should match
  if (newPassword !== confirmPassword) {
    setMatchError("Passwords do not match.");
    return;
  }

  alert("Password Changed Successfully");

  clearData();
  onClose();
};
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
    >
      <Box
        sx={{
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            color: "#1565C0",
            fontWeight: "bold",
            mb: 4,
          }}
        >
          Change Password
        </Typography>

        {/* Current Password */}

        <Typography sx={{ mb: 1 }}>
          Current Password{" "}
          <span style={{ color: "red" }}>*</span>
        </Typography>

        <TextField
          fullWidth
          size="small"
          type="password"
          placeholder="Enter Current Password"
          value={currentPassword}
          onChange={(e) => {
            setCurrentPassword(e.target.value);
            setCurrentError(false);
          }}
          error={currentError}
          helperText={
            currentError
              ? "Current Password is required"
              : ""
          }
        />

        {/* New Password */}

        <Typography
          sx={{
            mt: 3,
            mb: 1,
          }}
        >
          New Password{" "}
          <span style={{ color: "red" }}>*</span>
        </Typography>

        <TextField
          fullWidth
          size="small"
          type="password"
          placeholder="Enter New Password"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            setNewError(false);
            setMatchError("");
          }}
          error={newError || matchError !== ""}
          helperText={
  newError
    ? "New Password is required"
    : matchError
}
        />

        {/* Confirm Password */}

        <Typography
          sx={{
            mt: 3,
            mb: 1,
          }}
        >
          Confirm Password{" "}
          <span style={{ color: "red" }}>*</span>
        </Typography>

        <TextField
          fullWidth
          size="small"
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setConfirmError(false);
            setMatchError("");
          }}
        error={
  confirmError ||
  (newPassword !== confirmPassword &&
    confirmPassword !== "")
}
          helperText={
  confirmError
    ? "Confirm Password is required"
    : newPassword !== confirmPassword &&
      confirmPassword !== ""
    ? "Passwords do not match."
    : ""
}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mt: 4,
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              background:
                "linear-gradient(90deg,#1565C0,#0D47A1)",
              px: 4,
              fontWeight: "bold",
              textTransform: "none",

              "&:hover": {
                background:
                  "linear-gradient(90deg,#0D47A1,#08306B)",
              },
            }}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

export default ChangePasswordDialog;