import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function Button2(props) {
  return (
    <Stack spacing={2} sx={{ml:'100px'}}>
      <Button variant="contained" sx={{display:'flex'}}>{props.text}</Button>
    </Stack>
  );
}