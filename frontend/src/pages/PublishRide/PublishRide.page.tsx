import React, { Fragment, useEffect } from 'react';
import { AddCircleOutline, RemoveCircleOutline } from '@mui/icons-material';
import { Alert, Box, Button, IconButton, OutlinedInput, Snackbar, Stack, TextField, Typography } from '@mui/material';
import { useCallback, useState } from 'react';
import { SelectJourneyComponent } from 'src/components';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { PublishRideService } from 'src/store/ride/ride.api';
import { getUserData } from 'src/store/session/session.api';


interface JourneyType {
  start?: { label: string, value: string };
  end?: { label: string, value: string };
  seat: number;
  price?: number;
  datetime: string;
}

const PublishRidePage = () => {
  const userCars = useAppSelector((state) => state.session.user?.user?.cars);
  const [journey, setJourney] = useState<JourneyType>({ start: undefined, end: undefined, seat: 1, price: undefined, datetime: '' });
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const [additionalStops, setAdditionalStops] = useState<any[]>([]);

  const incrementJourney = () => {
    setAdditionalStops((pre) => ([...pre, null]));
  };

  const handleJouney = useCallback((key: string, value: string | number) => {
    setJourney((pre) => ({
      ...pre,
      [key]: value
    }));
  }, []);

  const handleAdditionalStops = useCallback((index: number, value: string) => {
    setAdditionalStops((pre) => {
      pre[index] = value;
      return [...pre];
    });
  }, []);

  const PublishRide = () => {
    if (userCars?.length === 0) return setError('Please add a car in profile to publish ride');
    if (!journey?.start || !journey?.end || !journey?.datetime || !journey.price) return setError('Please fill all the fields');
    dispatch(PublishRideService({ ...journey, start: journey?.start?.value || "", end: journey?.end?.value || "", additional_stops: additionalStops?.map(data => data?.value)?.filter(data => data) }));
  }

  useEffect(() => { dispatch(getUserData(1)) }, [])

  return (
    <Stack sx={{ width: "100%", height: "100%" }} justifyContent={"center"} alignItems={"center"}>
      <Stack width={400} gap={2} sx={{ border: "1px solid grey", padding: 4, borderRadius: "4px" }}>
        <SelectJourneyComponent label='Start From' value={journey?.start} onChange={(e) => handleJouney('start', e)} />
        <Stack gap={2}>
          {
            additionalStops?.map((data, index) => <Box sx={{ position: 'relative' }} key={index}>
              <SelectJourneyComponent label={`Additional Stop ${index + 1}`} value={data} onChange={(e) => handleAdditionalStops(index, e)} />
              <IconButton
                sx={{ position: 'absolute', right: -40, top: 8 }}
                onClick={() => setAdditionalStops((pre) => pre.filter((_, i) => i !== index))}
              >
                <RemoveCircleOutline />
              </IconButton>
            </Box>
            )
          }
          {additionalStops?.length < 2
            &&
            <Button onClick={incrementJourney}>
              <AddCircleOutline sx={{ fontSize: "18px" }} />
              <Typography variant="caption" display="block" gutterBottom>
                Add Additional Stop
              </Typography>
            </Button>}
        </Stack>
        <SelectJourneyComponent label='End' value={journey?.end} onChange={(e) => handleJouney('end', e)} />
        <Box sx={{ position: 'relative' }}>
          {journey.seat > 1
            &&
            <IconButton
              sx={{ position: 'absolute', left: -40, top: 8 }}
              onClick={() => handleJouney('seat', (journey?.seat || 1) - 1)}
            >
              <RemoveCircleOutline />
            </IconButton>}
          <OutlinedInput
            fullWidth
            inputProps={{ 'aria-label': 'weight' }}
            type="number"
            value={journey?.seat}
            readOnly
          />
          {journey.seat < 4
            &&
            <IconButton
              sx={{ position: 'absolute', right: -40, top: 8 }}
              onClick={() => handleJouney('seat', (journey?.seat || 1) + 1)}
            >
              <AddCircleOutline />
            </IconButton>}
        </Box>
        <TextField label="Price" type="number" value={journey?.price} onChange={(e) => handleJouney('price', e.target.value)} />
        <TextField type="datetime-local" value={journey?.datetime} onChange={(e) => handleJouney('datetime', e.target.value)} />
        <Button
          variant='contained'
          onClick={PublishRide}>
          Publish Ride
        </Button>
      </Stack >
      <Snackbar
        open={(Boolean(error))}
        autoHideDuration={3000}
        onClose={() => setError(null)}
      >
        <Alert
          severity="error"
          variant="filled"
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Stack >
  );
};

export default PublishRidePage;
