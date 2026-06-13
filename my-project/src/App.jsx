import { useState } from 'react'
import MediaCard from './card'
import BasicButtons from './buttons'
import Component1 from './component1'
import Section1 from './section1'
import mebel1 from './assets/image.png'
import Section2 from './section2'
import CardImg from './cardImg'
import mebel2 from './assets/lui-peng-8NxTrV6i4WQ-unsplash.png'
import mebel3 from './assets/erik-mclean-Ij9nIghkI6k-unsplash.png'
import mebel4 from './assets/sanibell-bv-g01h0WtY22s-unsplash.png'
import mebel5 from './assets/jean-philippe-delberghe-Ry9WBo3qmoc-unsplash.png'
import Section3 from './section3'
import mebel6 from './assets/image 1.png'
import Section4 from './section4'
import Button2 from './button2'
import BasicTextFields from './search'
import ActionAreaCard from './UserCard'
import { Card, CardContent, CardMedia, Typography, CardActionArea, Modal, Box, TextField, Button } from '@mui/material';
import mebel7 from './assets/llight 1.png'
import mebel8 from './assets/llight 1 (1).png'
import mebel9 from './assets/llight 1 (2).png'
import mebel10 from './assets/llight 1 (3).png'
import mebel11 from './assets/llight 1 (4).png'
import mebel12 from './assets/llight 1 (5).png'
import mebel13 from './assets/llight 1 (6).png'
import mebel14 from './assets/llight 1 (7).png'
import mebel15 from './assets/llight 1 (8).png'
import Chelovek from './assets/Ellipse 202.png'
import Chelovek1 from './assets/Frame 6356010.png'
import Chelovek2 from './assets/Frame 6356009.png'
import mebel16 from './assets/Rectangle 925.png'
import Section6 from './section6'
import mebel17 from './assets/Rectangle 928.png'
import mebel18 from './assets/Group 6356113.png'
import Section7 from './section7'
import logo1 from './assets/Medium.png'
import logo2 from './assets/Medium1.png'
import logo3 from './assets/Medium2.png'
import logo4 from './assets/Medium3.png'
import Footer from './footer'
import './App.css'

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', title: 'Software Engineer', image: mebel7, address: '123 Main St' },
    { id: 2, name: 'Jane Smith', title: 'Product Manager', image: mebel8, address: '456 Oak Ave' },
    { id: 3, name: 'Alice Johnson', title: 'UI/UX Designer', image: mebel9, address: '789 Pine Rd' },
    { id: 4, name: 'Bob Brown', title: 'Data Scientist', image: mebel10, address: '321 Cedar Blvd' },
    { id: 5, name: 'Carol Lee', title: 'Marketing Lead', image: mebel11, address: '654 Maple Dr' },
    { id: 6, name: 'David Kim', title: 'Sales Manager', image: mebel12, address: '987 Birch Ln' },
    { id: 7, name: 'Emily Chen', title: 'Operations Head', image: mebel13, address: '159 Spruce St' },
    { id: 8, name: 'Frank White', title: 'Finance Director', image: mebel14, address: '753 Walnut Ct' },
  ]);

  const [open, setOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    title: '',
    address: '',
    image: mebel15,
  });

  function deleteUser(id) {
    setUsers(prev => prev.filter(user => user.id !== id));
  }

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewProduct({ name: '', title: '', address: '', image: mebel15 });
  };

  const handleChange = (field) => (event) => {
    setNewProduct(prev => ({ ...prev, [field]: event.target.value }));
  };

  const addUser = () => {
    if (!newProduct.name.trim() || !newProduct.title.trim()) return;
    setUsers(prev => [
      ...prev,
      {
        id: prev.length > 0 ? Math.max(...prev.map(user => user.id)) + 1 : 1,
        name: newProduct.name,
        title: newProduct.title,
        address: newProduct.address,
        image: newProduct.image,
      },
    ]);
    handleClose();
  };

  return (
    <>
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <section className='section5'>
        <h1 className='text-4xl font-bold text-center' style={{ marginTop: '30px' }}>All Product</h1>
        <p className='text-center text-[#23262F]' style={{ marginTop: '30px' }}>The products we provide only for you as our service are selected from the <br /> best products with number 1 quality in the world</p>
        <div className='section5-btn'>
          <div onClick={handleOpen} style={{ display: 'inline-block', cursor: 'pointer' }}>
            <Button2 text='Add +' />
          </div>
          <BasicTextFields />
        </div>
        <div className='section5-cards'>
          {users.length === 0 ? (
            <div>Not Found!</div>
          ) : (
            users.map((user) => (
              <ActionAreaCard key={user.id} id={user.id} name={user.name} title={user.title} image={user.image} deleteUser={deleteUser} />
            ))
          )}
        </div>
        <Modal open={open} onClose={handleClose}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 360, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 4 }}>
            <Typography variant='h6' component='h2' gutterBottom>Add Product</Typography>
            <TextField fullWidth margin='normal' label='Name' value={newProduct.name} onChange={handleChange('name')} />
            <TextField fullWidth margin='normal' label='Title' value={newProduct.title} onChange={handleChange('title')} />
            <TextField fullWidth margin='normal' label='Address' value={newProduct.address} onChange={handleChange('address')} />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}>
              <Button variant='outlined' onClick={handleClose}>Cancel</Button>
              <Button variant='contained' onClick={addUser}>Add</Button>
            </Box>
          </Box>
        </Modal>
      </section>
      <Section6 />
      <Section7 />
      <Footer />
    </>
  )
}

export default App
