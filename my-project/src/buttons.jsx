import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function BasicButtons(props) {
  return (
    <Stack spacing={2} direction="row" sx={{ justifyContent: 'center',  marginTop:'100px'}}>
      <Button
        variant="contained"
        sx={{
          border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: '7px',
          bgcolor: 'rgba(255,255,255,0.18)',
          color: '#fff',
          minWidth: 200,
          height:'45px',
          backdropFilter: 'blur(12px)',
          boxShadow: 'none'
        }}
      >
        {props.value}
      </Button>
    </Stack>
  );
}