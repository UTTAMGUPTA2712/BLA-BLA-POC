import { AddCircleOutline, RemoveCircleOutline } from '@mui/icons-material'
import { Alert, Box, Button, IconButton, OutlinedInput, Snackbar, Stack, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from 'src/hooks'
import { BookRideService } from 'src/services'

export const ShowRideDetailComponent = () => {
    const ride = useAppSelector(state => state.ride.currentRide)
    console.log('ride: ', ride);
    const [seat, setSeat] = useState(1)
    const token = useAppSelector(state => state.session.user?.token)
    const [alertMessage, setAlertMessage] = useState({ open: false, message: '' })
    const navigate = useNavigate()
    const bookRide = async () => {
        try {
            const booking = {
                seat,
                ride: {
                    ...ride
                }
            }
            delete booking.ride.bookings;
            delete booking.ride.driver;
            const response = await BookRideService(token, booking);
            if (response) {
                navigate('/home')
                setAlertMessage({ open: true, message: 'Ride Booked Successfully' })
            }
        } catch (error) {
            // console.log('error: ', error);
        }
    }
    return (
        <Stack sx={{ width: "500px" }}>
            <Box sx={{ border: "1px solid grey", padding: 2 }}>
                <Box>
                    <span>Driver :</span>
                    {" "}
                    <span>{ride?.driver?.name}</span>
                </Box>
            </Box>
            <Box sx={{ border: "1px solid grey", padding: 2 }}>
                <Box>
                    <strong>Start From :</strong>
                    {" "}
                    <span>{ride?.start}</span>
                </Box>
                <Box>
                    <strong>End to :</strong>
                    {" "}
                    <span>{ride?.end}</span>
                </Box>
                <Box>
                    <strong>Seat :</strong>
                    {" "}
                    <span>{ride?.seat}</span>
                </Box>
                <Box>
                    <strong>Price :</strong>
                    {" "}
                    <span>{ride?.price}</span>
                </Box>
            </Box>
            <Box sx={{ border: "1px solid grey", padding: 2 }}>
                <Box>
                    <strong>Car :</strong>
                    {" "}
                    <span>{ride?.driver?.cars[0]?.name}</span>
                </Box>
                <Box>
                    <strong>Car Model :</strong>
                    {" "}
                    <span>{ride?.driver?.cars[0]?.model}</span>
                </Box>
                <Box>
                    <strong>Car Number :</strong>
                    {" "}
                    <span>{ride?.driver?.cars[0]?.car_number}</span>
                </Box>
            </Box>
            <Box sx={{ border: "1px solid grey", padding: 2 }}>
                <Box>
                    <Typography variant='h5'>Bookings</Typography>
                    {ride?.bookings.map((booking: any, index: number) => (
                        <Box key={index}>
                            <strong>Booking seat in  booking {index + 1} : </strong>
                            <span>{booking.seat}</span>
                        </Box>
                    ))}
                </Box>
            </Box>
            <Box sx={{ border: "1px solid grey", padding: 2 }}>
                <Box>
                    <Typography variant='h5'>Additional Stops</Typography>
                    {ride?.additional_stops.map((stop: string, index: number) => (
                        <Box key={index}>
                            <span>Stop {index + 1}</span>
                            <span>{stop}</span>
                        </Box>
                    ))}
                </Box>
            </Box>
            <Box sx={{ width: "80%", position: 'relative' }}>
                {seat > 1
                    &&
                    <IconButton
                        sx={{ position: 'absolute', left: -40, top: 8 }}
                        onClick={() => setSeat((pre) => pre - 1)}
                    >
                        <RemoveCircleOutline />
                    </IconButton>}
                <OutlinedInput
                    fullWidth
                    inputProps={{ 'aria-label': 'weight' }}
                    type="number"
                    value={seat}
                    readOnly
                />
                {seat < ride?.available_seats
                    &&
                    <IconButton
                        sx={{ position: 'absolute', right: -40, top: 8 }}
                        onClick={() => setSeat((pre) => pre + 1)}
                    >
                        <AddCircleOutline />
                    </IconButton>}
            </Box>
            <Button onClick={bookRide} variant="contained">
                Book Ride
            </Button>
            <Snackbar open={alertMessage.open}>
                <Alert
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%' }}>
                    {alertMessage.message}
                </Alert>
            </Snackbar>
        </Stack>

    )
}
