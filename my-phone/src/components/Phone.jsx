import React, { useEffect, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { AsYouType, parsePhoneNumberFromString } from "libphonenumber-js";
import { countries } from "./data/Country";

const Phone = ({ initialCountry = "CM", onChange }) => {
  const COUNTRIES = countries;
  const defaultCountry =
    COUNTRIES.find((c) => c.iso2 === initialCountry) || COUNTRIES[0];

  // 🌍 States
  const [country, setCountry] = useState(defaultCountry);
  const [rawValue, setRawValue] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [el64, setEl64] = useState("");
  const [intlFormat, setIntlFormat] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // 🧩 Validation logic
  function validateAndEmit(value) {
    const asYouType = new AsYouType(country.iso2);
    const formatted = asYouType.input(value || "");
    const parsed = parsePhoneNumberFromString(formatted, country.iso2);

    setRawValue(value);
    setIntlFormat(formatted);

    if (parsed) {
      setIsValid(parsed.isValid());
      setEl64(parsed.number); // E.164
    } else {
      setIsValid(false);
      setEl64("");
    }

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

  useEffect(() => {
    validateAndEmit(rawValue);
  }, [country]);

  return (
    <div className="card shadow-sm p-3">
      <div className="form-group">
        <div className="input-group">
          {/* 🌍 Country selector */}
          <button
            type="button"
            className="btn btn-outline-secondary d-flex align-items-center"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <ReactCountryFlag
              countryCode={country.iso2}
              svg
              style={{
                width: "1.5em",
                height: "1.5em",
                marginRight: "6px",
              }}
            />
            {country.dialCode}
            <i className="bi bi-chevron-down ms-2"></i>
          </button>

          {showDropdown && (
            <ul
              className="list-group position-absolute mt-5 shadow-sm"
              style={{
                zIndex: 1000,
                maxHeight: "250px",
                overflowY: "auto",
                width: "200px",
              }}
            >
              {COUNTRIES.map((c) => (
                <li
                  key={c.iso2}
                  className="list-group-item list-group-item-action d-flex align-items-center"
                  onClick={() => {
                    setCountry(c);
                    setShowDropdown(false);
                  }}
                >
                  <ReactCountryFlag
                    countryCode={c.iso2}
                    svg
                    style={{
                      width: "1.2em",
                      height: "1.2em",
                      marginRight: "8px",
                    }}
                  />
                  {c.name} ({c.dialCode})
                </li>
              ))}
            </ul>
          )}

          {/* 📞 Phone input */}
          <input
            type="tel"
            className="form-control"
            placeholder="Enter phone number"
            value={rawValue}
            onChange={(e) => validateAndEmit(e.target.value)}
          />
        </div>

        {/* ✅ Validation info */}
        <small
          className={`form-text ${isValid ? "text-success" : "text-danger"}`}
        >
          {isValid ? "Valid number" : "Invalid number"}
        </small>

        {/* 💡 Formatted numbers */}
        <div className="mt-2 small text-muted">
          <div>E.164: {el64 || "—"}</div>
          <div>Intl Format: {intlFormat || "—"}</div>
        </div>
      </div>
    </div>
  );
};

export default Phone;
