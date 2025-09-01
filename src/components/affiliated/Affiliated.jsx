import * as React from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function Affiliated({ imageLinks = [] }) {
  const [spacing, setSpacing] = React.useState(imageLinks.length === 2 ? 2 : 0);

  return (
    <Grid sx={{ flexGrow: 1 }} container spacing={2} justifyContent="center">
      <Grid item xs={12}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Affiliated Universities
        </Typography>
        <Grid
          container
          justifyContent="center"
          spacing={spacing}
          direction={imageLinks.length === 2 ? 'row' : 'column'}
        >
          {imageLinks.map((item, index) => (
            <Grid 
              key={index} 
              item 
              sx={{ 
                flexBasis: imageLinks.length === 2 ? '45%' : 'auto', 
                margin: '10px', 
                textAlign: 'center',
              }}
            >
              <Card 
                sx={{ 
                  width: imageLinks.length === 2 ? '100%' : '200px', 
                  margin: imageLinks.length === 2 ? 'auto' : '0 auto',
                }}
              >
                <CardMedia
                  component="img"
                  height="140"
                  image={item.image}
                  alt={`Image ${index + 1}`}
                  sx={{ objectFit: 'contain' }}
                />
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
}
