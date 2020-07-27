import FormControl from '@material-ui/core/FormControl';
import React from 'react';
import InputLabel from '@material-ui/core/InputLabel';
import Select from '@material-ui/core/Select';
import MenuItem from '@material-ui/core/MenuItem';

export default function Dropdown({
  id,
  label,
  items,
  value,
  setValue,
  width = 300,
}) {
  return (
    <FormControl variant={'outlined'}>
      <InputLabel id={`${id}-label`}>
        {label}
      </InputLabel>
      <Select
        label={label}
        labelId={`${id}-label`}
        id={id}
        value={value ? value : ''}
        onChange={setValue}
        style={{
          width,
        }}
      >
        {items.map((item, index) =>
          (
            <MenuItem
              key={`${item.value}-${index}`}
              value={item.value}
            >
              {item.label}
            </MenuItem>
          ))
        }
      </Select>
    </FormControl>
  );
}
