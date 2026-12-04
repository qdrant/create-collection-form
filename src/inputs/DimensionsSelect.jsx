import { useRef, useState } from "react";
import PropTypes from "prop-types";
import { Box, FormControl, MenuItem, Select } from "@mui/material";
import {
  CCFormControl,
  CCFormInputBase,
  CCFormLabel,
} from "../ThemedComponents.jsx";
import Description from "./Description.jsx";

const CUSTOM = "custom";
const CUSTOM_SELECT_WIDTH = 130;
// The select and the custom input form one control: the shared edge has square corners.
// CCFormInputBase rounds its corners under `&[variant='outlined']`, so the override needs
// that selector with a doubled class to outrank it.
const OUTLINED = "&&[variant='outlined']";
const JOINED_RIGHT = {
  [OUTLINED]: { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
};
const JOINED_LEFT = {
  [OUTLINED]: { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 },
};

/**
 * A dropdown of the sizes common embedding models output, plus "Custom",
 * which reveals a number input for any other size.
 */
const DimensionsSelect = ({ config, stepData, onChange }) => {
  const value = stepData ?? "";
  const options = config.options;
  const isCommon = (size) => options.includes(Number(size));

  // A size outside the common ones (e.g. restored from earlier input) opens as custom.
  const [custom, setCustom] = useState(() => value !== "" && !isCommon(value));

  // The select returns focus to itself once its menu closes, so focus is moved by hand
  // after the menu is gone: to the custom input when "Custom" was picked, else back to the select.
  const selectRef = useRef(null);
  const customRef = useRef(null);
  const focusAfterMenu = () =>
    (customRef.current || selectRef.current)?.focus();

  const handleSelect = (e) => {
    const selected = e.target.value;
    setCustom(selected === CUSTOM);
    if (selected !== CUSTOM) {
      onChange(Number(selected));
    }
  };

  const handleCustom = (e) => {
    let size = parseInt(e.target.value, 10);
    if (isNaN(size)) {
      size = "";
    } else if (config.max && size > config.max) {
      size = config.max;
    } else if (size < 1) {
      size = 1;
    }
    onChange(size);
  };

  return (
    <CCFormControl variant="standard">
      <CCFormLabel shrink id={`${config.name}-label`} htmlFor={config.name}>
        {config.title}
      </CCFormLabel>
      <Box sx={{ display: "flex", mt: 3 }}>
        <Select
          labelId={`${config.name}-label`}
          id={config.name}
          inputRef={selectRef}
          value={custom ? CUSTOM : value === "" ? "" : String(value)}
          onChange={handleSelect}
          displayEmpty
          renderValue={(selected) =>
            selected === ""
              ? config.placeholder || "Select dimensions"
              : selected === CUSTOM
                ? "Custom"
                : selected
          }
          input={<CCFormInputBase variant="outlined" />}
          MenuProps={{
            classes: { list: "dropdown-list" },
            disableRestoreFocus: true,
            slotProps: { transition: { onExited: focusAfterMenu } },
          }}
          sx={
            custom
              ? { flex: "none", width: CUSTOM_SELECT_WIDTH, ...JOINED_RIGHT }
              : { flex: 1, ...(value === "" && { color: "text.secondary" }) }
          }
        >
          {options.map((size) => (
            <MenuItem key={size} value={String(size)}>
              {size}
            </MenuItem>
          ))}
          <MenuItem value={CUSTOM}>Custom</MenuItem>
        </Select>
        {custom && (
          // Its own FormControl: MUI expects one input per FormControl.
          // The input box stretches to the select's height: MUI sizes a bare input 1px shorter.
          <FormControl sx={{ flex: 1, minWidth: 0 }}>
            <CCFormInputBase
              variant="outlined"
              id={`${config.name}-custom`}
              value={value}
              inputRef={customRef}
              onChange={handleCustom}
              placeholder={config.customPlaceholder || "Example: 2560"}
              inputProps={{
                inputMode: "numeric",
                "aria-label": "Custom Dimensions",
              }}
              sx={{ flex: 1, ml: "-1px", ...JOINED_LEFT }}
            />
          </FormControl>
        )}
      </Box>
      {config.description && <Description config={config} sx={{ mt: "3px" }} />}
    </CCFormControl>
  );
};

// props validation
DimensionsSelect.propTypes = {
  config: PropTypes.shape({
    title: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.number).isRequired,
    max: PropTypes.number,
    placeholder: PropTypes.string,
    customPlaceholder: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  stepData: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  onChange: PropTypes.func.isRequired,
};

export default DimensionsSelect;
