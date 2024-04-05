import { Box, Button, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useAppSelector } from 'src/hooks'

const UserListPage = () => {
    const [users, setUsers] = useState([])
    const curUser = useAppSelector(state => state.session.user)
    console.log('users: ', users);
    const getUsers = async () => {
        try {
            const response = await axios.get("http://localhost:8080/users")
            setUsers(response.data.rows)
        } catch (error) {
            console.log('error: ', error);
        }
    }
    useEffect(() => {
        getUsers()
    }, [])
    const updateUser = async (id: string, status: string) => {
        try {
            const response = await axios.put(`http://localhost:8080/users/${id}`, { status: status === "active" ? "inactive" : "active" },
                {
                    withCredentials: true,
                    headers: {
                        'Authorization': `Bearer ${curUser?.token}`
                    }
                })

            await getUsers()
        } catch (error) {
            console.log('error: ', error);
        }
    }
    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>S. No.</TableCell>
                    <TableCell>User UUID</TableCell>
                    <TableCell>User Name</TableCell>
                    <TableCell>User Email</TableCell>
                    <TableCell>User Status</TableCell>
                    <TableCell>Update User Status</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {users?.map((user: any, index: number) => (
                    <TableRow key={index} sx={{ border: "1px solid #ccc", padding: 2, marginBottom: 2, bgcolor: user.status === "active" ? "white" : "red" }}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{user.uuid}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.status}</TableCell>
                        <TableCell>
                            <Button onClick={() => updateUser(user.uuid, user.status)}>Update</Button>
                        </TableCell>
                    </TableRow>))}
            </TableBody>
        </Table>
    )
}

export default UserListPage