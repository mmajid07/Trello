import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, register } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Tabs,
  Tab,
} from "@mui/material";

export default function AuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, accessToken } = useSelector((state) => state.auth);

  const [tab, setTab] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ✅ Redirect after successful login/register
  useEffect(() => {
    if (accessToken) {
      navigate("/boards");
    }
  }, [accessToken, navigate]);

  const handleAuth = () => {
    if (!email || !password) return alert("Please fill all fields");

    if (tab === 0) {
      dispatch(login({ email, password }));
    } else {
      if (password !== confirmPassword) return alert("Passwords do not match");

      dispatch(register({ email, password }));
    }
  };

  return (
    <Box
      sx={{
        width: 400,
        margin: "auto",
        mt: 12,
        p: 4,
        boxShadow: 3,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        backgroundColor: "#fff",
      }}
    >
      <Typography variant="h5" textAlign="center" fontWeight="bold">
        {tab === 0 ? "Login" : "Register"}
      </Typography>

      <Tabs
        value={tab}
        onChange={(e, newValue) => setTab(newValue)}
        variant="fullWidth"
      >
        <Tab label="Login" />
        <Tab label="Register" />
      </Tabs>

      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
      />

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />

      {tab === 1 && (
        <TextField
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          fullWidth
        />
      )}

      {error && (
        <Typography color="error" textAlign="center">
          {error}
        </Typography>
      )}

      <Button
        variant="contained"
        onClick={handleAuth}
        disabled={loading}
        fullWidth
      >
        {loading ? (
          <CircularProgress size={24} color="inherit" />
        ) : tab === 0 ? (
          "Login"
        ) : (
          "Register"
        )}
      </Button>
    </Box>
  );
}
