"use client"; // This directive is important for components that use hooks like useState, useEffect, etc.

// If you NEED MUI for specific components and not globally, you can remove these.
// For a pure Tailwind project, we'll disable global MUI styling.
// import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";

// const theme = createTheme({
//   typography: {
//     fontFamily: "Roboto, sans-serif",
//   },
// });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/*
          If you are migrating AWAY from MUI, you can remove the ThemeProvider and CssBaseline entirely.
          If you STILL need MUI for certain components, keep them, but be aware of potential styling conflicts.
          For this exercise, let's assume we are fully migrating to Tailwind for the header.
        */}
        {/* <ThemeProvider theme={theme}> */}
          {/* <CssBaseline /> */}
          {children}
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}
