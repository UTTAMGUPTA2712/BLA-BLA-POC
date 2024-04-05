/* eslint-disable react/jsx-indent */
/* eslint-disable react/jsx-curly-spacing */
/* eslint-disable no-unused-vars */
import { Autocomplete, MenuItem, Select, TextField } from '@mui/material';
import { cities } from 'src/libs';
import { memo } from 'react';

// const cities = cityList.split('|').map((city) => city.trim());

interface SelectJourneyComponentType {
    label?: string;
    value: { label: string, value: string } | string | null | undefined;
    onChange: (e: any) => void;
}

export const SelectJourneyComponent = memo((props: SelectJourneyComponentType) => {
    const { label = "Select", value, onChange } = props;
    return (
        <Autocomplete
            fullWidth
            value={value || undefined}
            onChange={(e, data) => onChange(data)}
            options={cities}
            renderInput={(params) => <TextField {...params} label={label} />}
        />
    );
});

export default SelectJourneyComponent;
