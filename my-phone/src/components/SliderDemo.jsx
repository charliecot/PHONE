import React, { useState } from "react";
import { Slider, Typography } from "@mui/material";

export default function ExampleSlider() {
  const [value, setValue] = useState(30);

  return (
    <div style={{ width: 300, margin: "20px" }}>
      <Typography gutterBottom>Volume: {value}</Typography>
      <Slider
        value={value}
        onChange={(e, newValue) => setValue(newValue)}
        step={10}
        marks
        min={0}
        max={100}
        valueLabelDisplay="auto"
      />
    </div>
  );
}
