import { Avatar, Box, Button, Divider, Stack, TextField, Typography } from '@mui/material';

import './Profile.styles.scss';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { AddOrUpdateCarService } from 'src/store/car/car.api';

export default function ProfilePage() {
  const user = useAppSelector(state => state.session.user?.user);
  const [carDetails, setCarDetails] = useState<any>(user?.cars?.[0] || {});
  const [editDeatil, setEditDeatil] = useState(true);
  const dispatch = useAppDispatch();

  const saveCarDetails = () => {
    dispatch(AddOrUpdateCarService(carDetails))
    setEditDeatil((pre) => !pre);
  }

  return (
    <Stack sx={{ width: "100%", height: "100%", alignItems: "center", padding: 8 }} >
      <Stack sx={{ width: "600px", padding: 2, justifyContent: "space-between" }} direction={"row"}>
        <Stack gap={1}>
          <Typography variant='h4'>
            {user?.name}
          </Typography>
          <Typography>
            {user?.email}
          </Typography>
          <Typography>
            Experience Level : Novice
          </Typography>
          <Typography>
            4.5/5 - Rating
          </Typography>
        </Stack>
        <Avatar src={user?.profilePic} >
          {user?.name[0].toUpperCase()}
        </Avatar>
      </Stack>
      <Divider sx={{ width: "600px" }} />
      <Stack gap={2} width={600} padding={2}>
        <Box sx={{ position: "relative" }}>
          <Typography variant='h4'>
            Car Details
          </Typography>
          <Box sx={{ position: "absolute", right: 0, top: 0 }}>
            {editDeatil ? <Button onClick={() => setEditDeatil((pre) => !pre)}>
              Edit
            </Button> : <Button onClick={saveCarDetails}>
              Save
            </Button>}
          </Box>
        </Box>
        <Stack gap={1} width={"100%"}>
          <TextField
            fullWidth
            label="Car Name"
            variant='standard'
            value={carDetails?.name}
            onChange={(e) => setCarDetails((pre: any) => ({ ...pre, name: e.target.value }))}
            InputProps={{
              readOnly: editDeatil,
            }}
          />
          <TextField
            fullWidth
            label="Car Number"
            variant='standard'
            value={carDetails?.car_number}
            onChange={(e) => setCarDetails((pre: any) => ({ ...pre, car_number: e.target.value }))}
            InputProps={{
              readOnly: editDeatil,
            }}
          />
          <TextField
            fullWidth
            label="Car Model"
            variant='standard'
            value={carDetails?.model}
            onChange={(e) => setCarDetails((pre: any) => ({ ...pre, model: e.target.value }))}
            InputProps={{
              readOnly: editDeatil,
            }}
          />
          <TextField
            fullWidth
            multiline
            rows={4}
            maxRows={4}
            variant='standard'
            label="Car Feature"
            value={carDetails?.features}
            onChange={(e) => setCarDetails((pre: any) => ({ ...pre, features: e.target.value }))}
            InputProps={{
              readOnly: editDeatil,
            }}
          />
        </Stack>
      </Stack>
      <Stack width={600} gap={2} padding={2}>
        <Typography variant='h4'>
          About {user?.name}
        </Typography>
        <Typography>
          Hi, I am travelling to gurgaon for work purpose
          I’m chatty when I feel comfortable
          It’s all about the playlist!
          No smoking, please
          I’d prefer not to travel with pets
        </Typography>
      </Stack>
      <Divider sx={{ width: "600px" }} />

      <Stack width={600} gap={2} padding={2}>
        <Typography>
          Member Since {(new Date(user?.created_at)).toLocaleString()}
        </Typography>
      </Stack>
    </Stack>
  );
}
