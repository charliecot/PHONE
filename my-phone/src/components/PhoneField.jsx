import React, { useEffect, useState } from "react";
import {
  Card,
  Box,
  TextField,
  FormHelperText,
  Select,
  MenuItem,
  InputAdornment,
  Typography,
} from "@mui/material";
import ReactCountryFlag from "react-country-flag";
import { AsYouType, parsePhoneNumberFromString } from "libphonenumber-js";
import { countries } from "./data/Country";

const PhoneField = ({ initialCountry = "CM", onChange }) => {
  const COUNTRIES = countries;
  const defaultCountry =
    COUNTRIES.find((c) => c.iso2 === initialCountry) || COUNTRIES[0];

  // State setup
  const [country, setCountry] = useState(defaultCountry);
  const [rawValue, setRawValue] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [el64, setEl64] = useState("");
  const [intlFormat, setIntlFormat] = useState("");

  // 🧩 Validate and update values
  function validateAndEmit(value) {
    const asYouType = new AsYouType(country.iso2);
    const formatted = asYouType.input(value || "");
    const parsed = parsePhoneNumberFromString(formatted, country.iso2);

    setRawValue(value);
    setIntlFormat(formatted);

    if (parsed) {
      setIsValid(parsed.isValid());
      setEl64(parsed.number); // E.164 format
    } else {
      setIsValid(false);
      setEl64("");
    }

    // Notify parent if provided
    if (onChange) {
      onChange({
        country,
        rawValue: value,
        isValid: parsed?.isValid() || false,
        el64: parsed?.number || "",
        intlFormat: formatted,
      });
    }
  }

  // 🔁 Re-validate when country changes
  useEffect(() => {
    validateAndEmit(rawValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country]);

  return (
    <Card
      sx={{
        p: 3,
        boxShadow: 2,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {/* 🌍 Country + Phone input */}
      <Box display="flex" alignItems="center" gap={2}>
        {/* Country Select */}
        <Select
          value={country.iso2}
          onChange={(e) => {
            const selected = COUNTRIES.find((c) => c.iso2 === e.target.value);
            setCountry(selected);
          }}
          sx={{ width: 120 }}
          renderValue={(value) => {
            const selected = COUNTRIES.find((c) => c.iso2 === value);
            return (
              <Box display="flex" alignItems="center" gap={1}>
                <ReactCountryFlag
                  countryCode={selected.iso2}
                  svg
                  style={{ width: "1.5em", height: "1.5em" }}
                />
                <Typography variant="body2">{selected.dialCode}</Typography>
              </Box>
            );
          }}
        >
          {COUNTRIES.map((c) => (
            <MenuItem key={c.iso2} value={c.iso2}>
              <Box display="flex" alignItems="center" gap={1}>
                <ReactCountryFlag
                  countryCode={c.iso2}
                  svg
                  style={{ width: "1.2em", height: "1.2em" }}
                />
                <Typography variant="body2">
                  {c.name} ({c.dialCode})
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Select>

        {/* Phone Field */}
        <TextField
          label="Phone number"
          variant="outlined"
          fullWidth
          type="tel"
          value={rawValue}
          onChange={(e) => validateAndEmit(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                {country.dialCode}
              </InputAdornment>
            ),
          }}
          error={!isValid && rawValue.length > 0}
          helperText={
            rawValue.length > 0
              ? isValid
                ? "Valid phone number"
                : "Invalid phone number"
              : " "
          }
        />
      </Box>

      {/* 💡 Extra info */}
      <Box mt={1}>
        <Typography variant="body2" color="text.secondary">
          E.164: {el64 || "—"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Intl Format: {intlFormat || "—"}
        </Typography>
      </Box>
    </Card>
  );
};

export default PhoneField;
