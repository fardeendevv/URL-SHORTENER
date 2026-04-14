import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Link,
  List,
  ListItem,
  ListItemText,
  Stack,
  Snackbar,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import HistoryIcon from "@mui/icons-material/History";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const Home = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/urls/history`);
        if (!response.ok) {
          throw new Error("Unable to load URL history");
        }
        const data = await response.json();
        setHistory(data || []);
      } catch (err) {
        console.error(err);
      }
    };
    loadHistory();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!originalUrl.trim()) {
      setError("Please enter a valid URL to shorten.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/urls/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ originalUrl: originalUrl.trim() }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "URL shortening failed.");
      }

      const newShortLink = `${API_BASE}/api/urls/${data.shortUrl}`;
      setShortUrl(newShortLink);
      setSuccess("Your URL was shortened successfully.");
      setHistory((prev) => [
        {
          longUrl: originalUrl.trim(),
          shortUrl: data.shortUrl,
          clicks: 0,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ].slice(0, 10));
      setOriginalUrl("");
    } catch (err) {
      console.error(err);
      setError(err.message || "Shortening failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!shortUrl) return;
    await navigator.clipboard.writeText(shortUrl);
    setSuccess("Copied to clipboard.");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        px: 2,
        py: 4,
        background: "linear-gradient(180deg, #eef2ff 0%, #f8fafc 100%)",
      }}
    >
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            URL Shortener Dashboard
          </Typography>
          <Typography color="text.secondary">
            Create and copy short links instantly. Track your latest shortened URLs.
          </Typography>
        </Box>

        <Card sx={{ p: 3, borderRadius: 4, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6" mb={2} fontWeight={600}>
              Shorten a URL
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label="Paste any URL"
                  placeholder="https://example.com"
                  value={originalUrl}
                  onChange={(event) => setOriginalUrl(event.target.value)}
                  disabled={loading}
                />
                <Button variant="contained" type="submit" disabled={loading}>
                  {loading ? "Shortening..." : "Generate Short Link"}
                </Button>
              </Stack>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}

            {shortUrl && (
              <Card sx={{ mt: 3, p: 2, backgroundColor: "#fafafa" }}>
                <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" justifyContent="space-between" spacing={2}>
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Short link ready
                    </Typography>
                    <Link href={shortUrl} target="_blank" rel="noreferrer" underline="hover" sx={{ wordBreak: "break-all" }}>
                      {shortUrl}
                    </Link>
                  </Box>
                  <Button variant="outlined" startIcon={<ContentCopyIcon />} onClick={handleCopy}>
                    Copy
                  </Button>
                </Stack>
              </Card>
            )}
          </CardContent>
        </Card>

        <Card sx={{ p: 3, borderRadius: 4, boxShadow: 3 }}>
          <CardContent>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
              <HistoryIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Recent Shortened URLs
              </Typography>
            </Stack>
            <Divider sx={{ mb: 2 }} />
            {history.length === 0 ? (
              <Typography color="text.secondary">
                No shortened links yet. Create your first short URL above.
              </Typography>
            ) : (
              <List disablePadding>
                {history.map((entry) => (
                  <ListItem key={`${entry.shortUrl}-${entry.createdAt}`} sx={{ flexDirection: "column", alignItems: "flex-start", gap: 1, py: 2, px: 0 }}>
                    <ListItemText
                      primary={
                        <Box>
                          <Typography fontWeight={600}>{entry.longUrl}</Typography>
                          <Link href={`${API_BASE}/api/urls/${entry.shortUrl}`} target="_blank" rel="noreferrer" underline="hover" sx={{ display: "block", mt: 0.5 }}>
                            {`${API_BASE}/api/urls/${entry.shortUrl}`}
                          </Link>
                        </Box>
                      }
                      secondary={`Clicks: ${entry.clicks ?? 0}`}
                    />
                    <Chip label={new Date(entry.createdAt).toLocaleString()} size="small" />
                  </ListItem>
                ))}
              </List>
            )}
          </CardContent>
        </Card>
      </Box>

      <Snackbar
        open={Boolean(success)}
        autoHideDuration={3000}
        onClose={() => setSuccess("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ width: "100%" }} onClose={() => setSuccess("")}>
          {success}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Home;