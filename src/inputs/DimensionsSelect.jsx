import PropTypes from "prop-types";
import { FormHelperText, MenuItem, Typography } from "@mui/material";
import {
  CCFormAutoComplete,
  CCFormControl,
  CCFormInputBase,
  CCFormLabel,
} from "../ThemedComponents.jsx";
import { sizeError } from "./sizeError.js";

const CUSTOM = "custom";
const WHOLE_NUMBER = /^\d+$/;

/**
 * One editable input: a listed size fills it, and "Custom" empties it
 * for the user to type any size.
 */
const DimensionsSelect = ({ config, stepData, onChange }) => {
  const text = String(stepData ?? "");
  const sizes = config.options.map(String);
  const error = sizeError(stepData, config.max);

  // Text that is not a whole number is kept as typed, so its error can show.
  const handleText = (newText) =>
    onChange(WHOLE_NUMBER.test(newText) ? Number(newText) : newText);

  return (
    <CCFormAutoComplete
      freeSolo
      forcePopupIcon
      disableClearable
      options={[CUSTOM, ...sizes]}
      value={sizes.includes(text) ? text : null}
      inputValue={text}
      onChange={(_event, option) => handleText(option === CUSTOM ? "" : option)}
      // A pick is handled above; only typing is handled here.
      onInputChange={(_event, newText, reason) =>
        reason === "input" && handleText(newText)
      }
      renderOption={({ key, ...optionProps }, option) => (
        <MenuItem key={key} {...optionProps}>
          {option === CUSTOM ? (
            <>
              Custom&nbsp;
              <Typography variant="caption" color="text.secondary">
                Type any size up to {config.max}
              </Typography>
            </>
          ) : (
            option
          )}
        </MenuItem>
      )}
      renderInput={(params) => {
        const errorId = `${params.id}-error`;
        return (
          <CCFormControl variant="standard" error={Boolean(error)}>
            <CCFormLabel shrink htmlFor={params.id}>
              {config.title}
            </CCFormLabel>
            <CCFormInputBase
              {...params.InputProps}
              inputProps={{
                ...params.inputProps,
                inputMode: "numeric",
                "aria-describedby": error ? errorId : undefined,
              }}
              variant="outlined"
              id={params.id}
              placeholder="Select a size or type your own"
            />
            {error && <FormHelperText id={errorId}>{error}</FormHelperText>}
          </CCFormControl>
        );
      }}
    />
  );
};

// props validation
DimensionsSelect.propTypes = {
  config: PropTypes.shape({
    title: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.number).isRequired,
    max: PropTypes.number.isRequired,
  }).isRequired,
  stepData: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  onChange: PropTypes.func.isRequired,
};

export default DimensionsSelect;
