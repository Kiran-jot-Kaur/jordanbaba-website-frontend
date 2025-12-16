"use client";

import * as React from "react";
import { AppBar, Toolbar, Typography, Button, Container, Grid, Card, CardContent, Box } from "@mui/material";

export default function HomePage() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Header */}
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight={700}>
            JordanBaba
          </Typography>
        </Toolbar>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* <Typography variant="h6" fontWeight={700}>
            JordanBaba
          </Typography> */}
          <Box>
            <Button color="inherit">Home</Button>
            <Button color="inherit">Products</Button>
            <Button color="inherit">About</Button>
            <Button variant="contained">Contact</Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ py: 10, background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)" }}>
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" fontWeight={800} gutterBottom>
                Global B2B Trading Platform
              </Typography>
              <Typography variant="body1" sx={{ mb: 3 }}>
                Connect buyers and sellers worldwide with verified suppliers, quality products, and trusted services.
              </Typography>
              <Button size="large" variant="contained">Explore Marketplace</Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  height: 280,
                  borderRadius: 4,
                  backgroundColor: "#e0e0e0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                }}
              >
                Hero Image / Illustration
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>
          Why Choose Us
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {["Verified Suppliers", "Secure Payments", "Global Reach"].map((item) => (
            <Grid item xs={12} md={4} key={item}>
              <Card sx={{ height: "100%", borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {item}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reliable and scalable B2B solutions.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ py: 4, backgroundColor: "#111", color: "#fff" }}>
        <Container sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="body2">© 2025 JordanBaba Clone</Typography>
          <Typography variant="body2">Privacy • Terms</Typography>
        </Container>
      </Box>
    </Box>
  );
}
