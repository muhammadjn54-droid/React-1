import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Button from '@mui/material/Button';

export default function UserCard(props) {
    return (
        <Card sx={{ maxWidth: 345 }}>
            <CardActionArea sx={{ width: 380 }}>
                <CardMedia
                    component="img"
                    height="140"
                    image={props.image}
                    alt="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">{props.name}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{props.title}</Typography>
                    <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        sx={{ mr: 1, mt: 2, borderRadius: 1, textTransform: 'none' }}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        size="small"
                        sx={{ borderRadius: 1, mt: 2, textTransform: 'none' }}
                        onClick={() => props.deleteUser(props.id)}
                    >
                        Delete
                    </Button>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}