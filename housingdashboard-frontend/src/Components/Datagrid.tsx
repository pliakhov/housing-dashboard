import * as React from "react";
import Box from "@mui/material/Box";

type DatagridProps = {
  title?: string;
  subtitle?: string;
};

export default function Datagrid({
  title = "Historical Canada Housing",
  subtitle = "Data Dashboard",
}: DatagridProps) {
  return (
    <Box component="section" sx={{ p: 2 }}>
      <h1>{title}</h1>
      <h2>{subtitle}</h2>
    </Box>
  );
}
