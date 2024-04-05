import { Box, Button, Stack, TextField } from '@mui/material';
import { useCallback, useState } from 'react';
import { DialogComponent, SelectJourneyComponent, ShowRideDetailComponent } from 'src/components';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { GetRideDeatilByService, GetRideService } from 'src/store/ride/ride.api';
interface JourneyType {
  start?: { label: string, value: string };
  end?: { label: string, value: string };
  seat: number;
  price?: number;
  datetime: string;
}

const HomePage = () => {
  const [journey, setJourney] = useState<JourneyType>({ start: undefined, end: undefined, seat: 1, datetime: '' });
  const dispatch = useAppDispatch()
  const currentRide = useAppSelector(state => state.ride.currentRide)
  const [open, setOpen] = useState(false)
  const rides = useAppSelector(state => state.ride.ride)
  const handleJourney = useCallback((key: string, value: string | number) => {
    setJourney((pre) => ({
      ...pre,
      [key]: value
    }));
  }, [])
  const searchRide = () => {
    dispatch(GetRideService({ ...journey, start: journey?.start?.value || "", end: journey?.end?.value || "", }))
  }
  const viewRideDetail = (id: string) => {
    setOpen(true)
    dispatch(GetRideDeatilByService(id))
  }
  
  return (
    <Stack sx={{ width: "100%", height: "100%" }} alignItems={"center"} justifyContent={"center"} padding={8}>
      <Stack direction={"row"} maxWidth={1000} width={"90%"}>
        <SelectJourneyComponent label='Start From' onChange={(e) => handleJourney("start", e)} value={journey?.start} />
        <SelectJourneyComponent label='End to' onChange={(e) => handleJourney("end", e)} value={journey?.end} />
        <TextField fullWidth type="datetime-local" value={journey?.datetime} onChange={(e) => handleJourney('datetime', e.target.value)} />
        <TextField fullWidth type="number" value={journey?.seat} onChange={(e) => handleJourney('seat', e.target.value)} />
        <Button onClick={searchRide} variant="contained">Search</Button>
      </Stack>
      <Stack direction={"column"} maxWidth={1000} width={"90%"}>
        {rides?.map((ride: any, index: number) => (
          <Box key={index} sx={{ border: "1px solid #ccc", padding: 2, marginBottom: 2 }}>
            <Stack direction={"row"} justifyContent={"space-between"}>
              <Stack direction={"column"}>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <span>Start From</span>
                  <span>{ride.start}</span>
                </Stack>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <span>End to</span>
                  <span>{ride.end}</span>
                </Stack>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <span>Seat</span>
                  <span>{ride.seat}</span>
                </Stack>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <span>Price</span>
                  <span>{ride.price}</span>
                </Stack>
                <Stack direction={"row"} justifyContent={"space-between"}>
                  <span>DateTime</span>
                  <span>{ride.datetime}</span>
                </Stack>
              </Stack>
              <Button variant="contained" onClick={() => viewRideDetail(ride.uuid)}>View</Button>
            </Stack>
          </Box>
        ))}
      </Stack>
      <DialogComponent title={'Ride Detail'} open={open} onClose={() => setOpen(false)}>
        <ShowRideDetailComponent />
      </DialogComponent>
    </Stack>
  );
};

export default HomePage;
